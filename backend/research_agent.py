import requests
import json
import os
from dotenv import load_dotenv
import google.generativeai as genai

# -----------------------------
# ENV Setup
# -----------------------------

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
NEWS_API_KEY = os.getenv("NEWS_API_KEY")

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("gemini-1.5-flash")


# ------------------------------------------------
# 1️⃣ NEWS INTELLIGENCE
# ------------------------------------------------

def get_company_news(company_name):

    if not company_name:
        return []

    try:

        url = f"https://newsapi.org/v2/everything?q={company_name}&sortBy=publishedAt&apiKey={NEWS_API_KEY}"

        response = requests.get(url)
        data = response.json()

        articles = []

        for article in data.get("articles", [])[:5]:

            articles.append({
                "title": article.get("title"),
                "source": article.get("source", {}).get("name"),
                "url": article.get("url"),
                "published_at": article.get("publishedAt")
            })

        return articles

    except:
        return []


# ------------------------------------------------
# 2️⃣ LITIGATION INTELLIGENCE
# ------------------------------------------------

def get_litigation_cases(company_name):

    if not company_name:
        return []

    try:

        url = f"https://api.courtlistener.com/api/rest/v3/search/?q={company_name}"

        response = requests.get(url)

        data = response.json()

        cases = []

        for case in data.get("results", [])[:5]:

            cases.append({
                "case_name": case.get("caseName"),
                "court": case.get("court"),
                "date_filed": case.get("dateFiled"),
                "status": case.get("status")
            })

        return cases

    except:
        return []


# ------------------------------------------------
# 3️⃣ SECTOR RISK INTELLIGENCE
# ------------------------------------------------

def analyze_sector_risk(sector):

    if not sector:
        return []

    prompt = f"""
You are a financial risk analyst.

Analyze the current risks affecting the {sector} industry in India.

Return JSON format:

{{
"sector_risks":[
"risk1",
"risk2",
"risk3"
]
}}
"""

    try:

        response = model.generate_content(prompt)

        text = response.text.replace("```json", "").replace("```", "").strip()

        return json.loads(text)

    except:

        return {"sector_risks": []}


# ------------------------------------------------
# 4️⃣ REGULATORY ALERTS
# ------------------------------------------------

def get_regulatory_alerts(company_name, sector):

    prompt = f"""
You are a financial regulatory intelligence AI.

Identify potential regulatory risks related to:

Company: {company_name}
Sector: {sector}

Include possible alerts related to:
- RBI
- SEBI
- GST enforcement
- Government policy changes

Return JSON format:

{{
"regulatory_alerts":[
"alert1",
"alert2",
"alert3"
]
}}
"""

    try:

        response = model.generate_content(prompt)

        text = response.text.replace("```json", "").replace("```", "").strip()

        return json.loads(text)

    except:

        return {"regulatory_alerts": []}


# ------------------------------------------------
# 5️⃣ NEWS RISK ANALYSIS
# ------------------------------------------------

def analyze_news_risk(news_articles):

    if not news_articles:
        return {"news_risk_summary": "No major news risk detected"}

    news_text = ""

    for article in news_articles:
        news_text += article["title"] + "\n"

    prompt = f"""
You are a financial risk AI.

Analyze the following company news headlines and determine if there are any financial or reputational risks.

Headlines:
{news_text}

Return JSON:

{{
"news_risk_summary":"summary of potential risks"
}}
"""

    try:

        response = model.generate_content(prompt)

        text = response.text.replace("```json", "").replace("```", "").strip()

        return json.loads(text)

    except:

        return {"news_risk_summary": "Unable to analyze news risk"}


# ------------------------------------------------
# 6️⃣ LITIGATION RISK ANALYSIS
# ------------------------------------------------

def analyze_litigation_risk(cases):

    if not cases:
        return {"litigation_risk": "No major litigation cases found"}

    case_text = ""

    for case in cases:
        case_text += str(case.get("case_name")) + "\n"

    prompt = f"""
You are a legal risk AI for banking credit analysis.

Analyze these court cases and determine the possible risk to the company.

Cases:
{case_text}

Return JSON:

{{
"litigation_risk":"summary of legal risk"
}}
"""

    try:

        response = model.generate_content(prompt)

        text = response.text.replace("```json", "").replace("```", "").strip()

        return json.loads(text)

    except:

        return {"litigation_risk": "Unable to analyze litigation risk"}


# ------------------------------------------------
# 7️⃣ MAIN RESEARCH AGENT
# ------------------------------------------------

def run_research_agent(financial_data):

    company_name = financial_data.get("company_name", "")
    sector = financial_data.get("sector", "")

    # News
    news_articles = get_company_news(company_name)

    # Litigation
    litigation_cases = get_litigation_cases(company_name)

    # Sector Risk
    sector_risk = analyze_sector_risk(sector)

    # Regulatory Alerts
    regulatory_alerts = get_regulatory_alerts(company_name, sector)

    # Risk summaries
    news_risk = analyze_news_risk(news_articles)

    litigation_risk = analyze_litigation_risk(litigation_cases)

    return {

        "news_intelligence": news_articles,

        "news_risk_analysis": news_risk,

        "litigation_intelligence": litigation_cases,

        "litigation_risk_analysis": litigation_risk,

        "sector_risk_intelligence": sector_risk,

        "regulatory_alerts": regulatory_alerts
    }