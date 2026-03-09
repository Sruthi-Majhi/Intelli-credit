from dotenv import load_dotenv
import fitz
import pdfplumber
import camelot
import numpy as np
from fastapi import FastAPI, UploadFile
from typing import List
import google.generativeai as genai
import json
import os
import easyocr
from research_agent import run_research_agent

app = FastAPI()

# -----------------------------
# OCR Initialization
# -----------------------------

reader = easyocr.Reader(['en'])

# -----------------------------
# Gemini Setup
# -----------------------------

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "YOUR_API_KEY")

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("gemini-3-flash-preview")


# ------------------------------------------------
# 1. Detect PDF Type
# ------------------------------------------------

def detect_pdf_type(pdf_path):

    doc = fitz.open(pdf_path)

    total_pages = len(doc)
    pages_with_text = 0
    pages_with_images = 0

    for page in doc:

        text = page.get_text().strip()
        images = page.get_images(full=True)

        if len(text) > 30:
            pages_with_text += 1

        if len(images) > 0:
            pages_with_images += 1

    if pages_with_text == total_pages:
        return "digital"

    elif pages_with_images == total_pages and pages_with_text == 0:
        return "scanned"

    elif pages_with_images > 0 and pages_with_text > 0:
        return "ocr"

    return "unknown"


# ------------------------------------------------
# 2. Extract Text
# ------------------------------------------------

def extract_text_pdf(pdf_path):

    text_content = []

    with pdfplumber.open(pdf_path) as pdf:

        for page in pdf.pages:

            text = page.extract_text()

            if text:
                text_content.append(text)

    return "\n".join(text_content)


# ------------------------------------------------
# 3. Extract Tables
# ------------------------------------------------

def extract_tables_pdf(pdf_path):

    tables = []

    try:

        tables_found = camelot.read_pdf(
            pdf_path,
            pages="all",
            flavor="stream"
        )

        for table in tables_found:
            tables.append(table.df)

    except:
        pass

    return tables


# ------------------------------------------------
# 4. OCR for scanned PDFs
# ------------------------------------------------

def ocr_scanned_pdf(pdf_path):

    doc = fitz.open(pdf_path)

    text_results = []

    for page in doc:

        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))

        img = np.frombuffer(
            pix.samples,
            dtype=np.uint8
        ).reshape(pix.height, pix.width, pix.n)

        result = reader.readtext(img)

        page_text = ""

        for detection in result:

            text = detection[1]
            page_text += text + " "

        text_results.append(page_text)

    return "\n".join(text_results)


# ------------------------------------------------
# 5. Clean Text
# ------------------------------------------------

def clean_text(text):

    text = text.replace("\n", " ")
    text = text.replace("  ", " ")

    return text


# ------------------------------------------------
# 6. Filter Important Sections
# ------------------------------------------------

def filter_sections(text):

    keywords = [

        "revenue",
        "profit",
        "borrowings",
        "debt",
        "assets",
        "liabilities",
        "contingent liabilities",
        "related party",
        "auditor",
        "litigation",
        "legal proceedings",
        "credit rating",
        "gst",
        "gstr",
        "bank",
        "cash flow"

    ]

    lines = text.split(".")

    filtered = []

    for line in lines:

        for keyword in keywords:

            if keyword in line.lower():
                filtered.append(line)
                break

    return ". ".join(filtered)


# ------------------------------------------------
# 7. Merge Text + Tables
# ------------------------------------------------

def merge_text_tables(text, tables):

    tables_text = ""

    for table in tables:
        tables_text += table.to_csv(index=False) + "\n"

    combined_text = text + "\n\nFinancial Tables:\n" + tables_text

    return combined_text


# ------------------------------------------------
# 8. LLM Extraction
# ------------------------------------------------

def extract_financial_data(text):

    text = text[:20000]

    prompt = f"""
You are a financial risk analysis AI.

The following text comes from corporate documents such as:

• Annual reports
• Credit rating reports
• Legal notices
• Bank sanction letters
• GST filings etc

Extract the following structured information.

Fields to extract:

company_name
revenue_latest
profit_latest
total_debt_latest
assets
liabilities
contingent_liabilities
operating_cash_flow
gstr1_sales
gstr3b_sales
bank_credits
related_party_transactions
auditor_remarks
litigation_mentions
credit_rating_changes

Rules:

• Company name usually appears on the first page or header
• Return only the official company name
• Convert numeric values into numbers
• Remove currency symbols
• If value is missing return null
• Do NOT guess values
• Return STRICT JSON

Example output format:

{{
"company_name": "ABC Industries Ltd",
"revenue_latest": 120000,
"profit_latest": 14000,
"total_debt_latest": 35000,
"assets": 200000,
"liabilities": 80000,
"contingent_liabilities": 5000,
"operating_cash_flow": 12000,
"gstr1_sales": 110000,
"gstr3b_sales": 108000,
"bank_credits": 115000,
"related_party_transactions": "...",
"auditor_remarks": "...",
"litigation_mentions": "...",
"credit_rating_changes": "..."
}}

Document:
{text}
"""

    try:

        response = model.generate_content(prompt)

        output = response.text

        output = output.replace("```json", "").replace("```", "").strip()

        return json.loads(output)

    except:

        return {"error": "LLM extraction failed"}


# ------------------------------------------------
# 9. FRAUD DETECTION LOGIC
# ------------------------------------------------

def check_gst_mismatch(data):

    try:
        gstr1 = float(data.get("gstr1_sales", 0))
        gstr3b = float(data.get("gstr3b_sales", 0))
    except:
        return {"flag": False}

    if gstr1 > 0 and gstr3b > 0:

        difference = abs(gstr1 - gstr3b)

        ratio = difference / gstr1

        if ratio > 0.20:

            return {
                "flag": True,
                "message": "Large mismatch between GSTR-1 and GSTR-3B",
                "difference": difference
            }

    return {"flag": False}


def check_bank_vs_gst(data):

    try:
        gst_sales = float(data.get("gstr1_sales", 0))
        bank_credits = float(data.get("bank_credits", 0))
    except:
        return {"flag": False}

    if gst_sales > 0 and bank_credits > 0:

        if bank_credits > gst_sales * 1.30:

            return {
                "flag": True,
                "message": "Bank credits exceed GST sales significantly"
            }

    return {"flag": False}


def check_revenue_vs_cashflow(data):

    try:
        revenue = float(data.get("revenue_latest", 0))
        cashflow = float(data.get("operating_cash_flow", 0))
    except:
        return {"flag": False}

    if revenue > 0 and cashflow > 0:

        if revenue > cashflow * 3:

            return {
                "flag": True,
                "message": "Revenue much higher than operating cash flow"
            }

    return {"flag": False}


# ------------------------------------------------
# 10. API Endpoint (MULTI FILE SUPPORT)
# ------------------------------------------------

@app.post("/analyze")

async def analyze(files: List[UploadFile]):

    combined_text = ""

    for file in files:

        file_path = f"temp_{file.filename}"

        with open(file_path, "wb") as f:
            f.write(await file.read())

        pdf_type = detect_pdf_type(file_path)

        if pdf_type == "digital":

            text = extract_text_pdf(file_path)
            tables = extract_tables_pdf(file_path)

        else:

            text = ocr_scanned_pdf(file_path)
            tables = []

        text = clean_text(text)

        text = filter_sections(text)

        combined_text += text + "\n\n"

        os.remove(file_path)

    # Run LLM on combined documents
    financial_data = extract_financial_data(combined_text)

    # Fraud Checks
    gst_check = check_gst_mismatch(financial_data)

    bank_check = check_bank_vs_gst(financial_data)

    revenue_cashflow_check = check_revenue_vs_cashflow(financial_data)

    fraud_flags = []

    if gst_check["flag"]:
        fraud_flags.append(gst_check)

    if bank_check["flag"]:
        fraud_flags.append(bank_check)

    if revenue_cashflow_check["flag"]:
        fraud_flags.append(revenue_cashflow_check)

    return {

        "documents_processed": len(files),

        "financial_data": financial_data,

        "fraud_detection": fraud_flags

    }
    # research_intelligence = run_research_agent(financial_data)