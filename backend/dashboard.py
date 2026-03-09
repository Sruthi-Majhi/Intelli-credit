import streamlit as st
import requests
import pandas as pd
import matplotlib.pyplot as plt

API_URL = "http://127.0.0.1:8000/analyze"

st.set_page_config(page_title="Intelli-Credit", layout="wide")

# ------------------------------
# UI THEME (Blue + White + Teal)
# ------------------------------

st.markdown("""
<style>

.main {
    background: linear-gradient(to bottom,#ffffff,#C7E6E8);
}

h1,h2,h3{
    color:#1F2937;
}

.stButton>button{
    background-color:#2563EB;
    color:white;
    border-radius:10px;
    padding:10px 20px;
    border:none;
}

.stButton>button:hover{
    background-color:#1D4ED8;
}

[data-testid="stMetric"]{
    background:white;
    padding:20px;
    border-radius:12px;
    box-shadow:0px 4px 10px rgba(0,0,0,0.1);
}

section[data-testid="stFileUploader"]{
    background:white;
    padding:15px;
    border-radius:10px;
}

</style>
""", unsafe_allow_html=True)

# ------------------------------
# HERO SECTION
# ------------------------------

st.markdown("""
<div style='text-align:center;padding:40px'>
<h1>Corporate Credit <span style="color:#2563EB">Analyzer</span></h1>
<p style='color:#4B5563;font-size:18px'>
AI-Powered Credit Analysis Platform for Financial Documents
</p>
</div>
""", unsafe_allow_html=True)

# ------------------------------
# FILE UPLOAD (MULTIPLE FILES)
# ------------------------------

st.markdown("### 📄 Upload Financial Documents")

uploaded_files = st.file_uploader(
    "Upload Annual Reports, Legal Notices, Rating Reports, etc.",
    type=["pdf"],
    accept_multiple_files=True
)

# ------------------------------
# ANALYSIS
# ------------------------------

if uploaded_files:

    st.write(f"📑 {len(uploaded_files)} document(s) selected")

    if st.button("🚀 Analyze Documents"):

        with st.spinner("Processing documents..."):

            files = []

            for file in uploaded_files:
                files.append(
                    ("files", (file.name, file, "application/pdf"))
                )

            response = requests.post(
                API_URL,
                files=files
            )

        if response.status_code == 200:

            result = response.json()
            data = result.get("financial_data", {})

            st.success("Analysis Complete")
            
            st.subheader("Company")

            st.success(data.get("company_name","Not detected"))

            # ------------------------------
            # KEY METRICS
            # ------------------------------

            st.subheader("📊 Key Financial Metrics")

            col1, col2, col3 = st.columns(3)

            with col1:
                st.metric("Revenue", data.get("revenue_latest", "N/A"))

            with col2:
                st.metric("Profit", data.get("profit_latest", "N/A"))

            with col3:
                st.metric("Total Debt", data.get("total_debt_latest", "N/A"))

            # ------------------------------
            # GST & BANKING METRICS
            # ------------------------------

            st.subheader("📑 GST & Banking Metrics")

            col4, col5, col6 = st.columns(3)

            with col4:
                st.metric("GSTR-1 Sales", data.get("gstr1_sales", "N/A"))

            with col5:
                st.metric("GSTR-3B Sales", data.get("gstr3b_sales", "N/A"))

            with col6:
                st.metric("Bank Credits", data.get("bank_credits", "N/A"))

            col7, col8 = st.columns(2)

            with col7:
                st.metric("Operating Cash Flow", data.get("operating_cash_flow", "N/A"))

            with col8:
                st.metric("Contingent Liabilities", data.get("contingent_liabilities", "N/A"))

            st.divider()

            # ------------------------------
            # FINANCIAL TRENDS
            # ------------------------------

            st.subheader("📈 Financial Trends")

            revenue_history = data.get("revenue_history")
            profit_history = data.get("profit_history")
            debt_history = data.get("total_debt_history")

            charts = []

            if revenue_history:
                charts.append(("Revenue", revenue_history))

            if profit_history:
                charts.append(("Profit", profit_history))

            if debt_history:
                charts.append(("Total Debt", debt_history))

            if charts:

                cols = st.columns(len(charts))

                for i, (title, history) in enumerate(charts):

                    df = pd.DataFrame(
                        list(history.items()),
                        columns=["Year", title]
                    )

                    df[title] = pd.to_numeric(df[title], errors="coerce")
                    df = df.dropna()

                    if not df.empty:

                        fig, ax = plt.subplots()

                        colors = {
                            "Revenue": "#2563EB",
                            "Profit": "#10B981",
                            "Total Debt": "#0EA5A4"
                        }

                        ax.plot(
                            df["Year"],
                            df[title],
                            marker="o",
                            color=colors.get(title, "#2563EB")
                        )

                        ax.set_title(f"{title} Trend")
                        ax.set_xlabel("Year")
                        ax.set_ylabel(title)

                        cols[i].pyplot(fig)

            else:

                st.info("No year-wise financial trends detected")

            # ------------------------------
            # GST COMPARISON CHART
            # ------------------------------

            gstr1 = data.get("gstr1_sales")
            gstr3b = data.get("gstr3b_sales")

            if gstr1 and gstr3b:

                try:

                    gstr1 = float(gstr1)
                    gstr3b = float(gstr3b)

                    st.subheader("📊 GST Filing Comparison")

                    df = pd.DataFrame({
                        "Source": ["GSTR-1", "GSTR-3B"],
                        "Amount": [gstr1, gstr3b]
                    })

                    fig, ax = plt.subplots()

                    ax.bar(
                        df["Source"],
                        df["Amount"],
                        color=["#2563EB", "#0EA5A4"]
                    )

                    ax.set_title("GST Filing Consistency")

                    st.pyplot(fig)

                except:
                    pass

            st.divider()

            # ------------------------------
            # RISK INDICATORS
            # ------------------------------

            st.subheader("⚠ Risk Indicators")

            col1, col2 = st.columns(2)

            with col1:

                st.markdown("### Auditor Remarks")
                st.info(data.get("auditor_remarks", "Not detected"))

                st.markdown("### Litigation Mentions")
                st.warning(data.get("litigation_mentions", "None detected"))

            with col2:

                st.markdown("### Credit Rating Changes")
                st.success(data.get("credit_rating_changes", "No rating change"))

                st.markdown("### Related Party Transactions")
                st.write(data.get("related_party_transactions", "Not found"))

            st.divider()

            # ------------------------------
            # FRAUD DETECTION
            # ------------------------------

            fraud_flags = result.get("fraud_detection", [])

            st.subheader("🚨 Fraud Detection Insights")

            if fraud_flags:

                st.error("Potential Financial Risk Signals Detected")

                for flag in fraud_flags:

                    message = flag.get("message", "Risk detected")

                    st.warning(message)

            else:

                st.success("No fraud indicators detected")

            st.divider()

            # ------------------------------
            # RAW JSON
            # ------------------------------

            with st.expander("View Raw Extracted JSON"):
                st.json(result)

        else:

            st.error("Error processing document")
            st.write(response.text)