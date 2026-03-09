import React from 'react';
import { FiDownloadCloud, FiMail, FiPrinter } from 'react-icons/fi';

const CAMReport = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Credit Appraisal Memo</h1>
          <p className="text-slate-500 mt-1">Auto-generated draft ready for final committee review.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <FiPrinter /> Print
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
            <FiMail /> Email
          </button>
          <button className="px-5 py-2 bg-fintech-blue text-white rounded-lg text-sm font-medium hover:bg-fintech-secondary shadow-md flex items-center gap-2 transition-colors">
            <FiDownloadCloud /> Download PDF
          </button>
        </div>
      </div>

      {/* Report Document Style */}
      <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border border-slate-200 max-w-4xl mx-auto print:shadow-none print:border-none">
        
        {/* Header */}
        <div className="border-b-2 border-fintech-blue pb-6 mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-fintech-blue tracking-tight">INTELLI-CREDIT</h2>
            <p className="text-sm font-semibold text-slate-500 tracking-widest mt-1">CREDIT APPRAISAL MEMO</p>
          </div>
          <div className="text-right text-sm text-slate-600">
            <p><span className="font-semibold text-slate-800">Date:</span> Oct 24, 2024</p>
            <p><span className="font-semibold text-slate-800">App ID:</span> IC-2024-9982</p>
            <p><span className="font-semibold text-slate-800">Prepared By:</span> AI Agent & John Doe</p>
          </div>
        </div>

        {/* Company Overview */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-slate-900 mb-4 bg-slate-50 p-2 rounded">1. Executive Summary & Company Overview</h3>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm text-slate-700 mb-6 px-2">
            <div><span className="font-semibold">Company Name:</span> Acme Corp Ltd.</div>
            <div><span className="font-semibold">CIN:</span> L01631KA2010PTC096843</div>
            <div><span className="font-semibold">Industry Sector:</span> Manufacturing</div>
            <div><span className="font-semibold">Years of Operation:</span> 14 Years</div>
            <div><span className="font-semibold">Requested Facility:</span> Term Loan</div>
            <div><span className="font-semibold">Requested Amount:</span> ₹50,000,000</div>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 px-2">
            Acme Corp Ltd. is a mid-sized manufacturing unit specializing in auto-ancillaries. The company exhibits stable YoY growth of 15% and has a well-established clientele. Requested facility is for capacity expansion in their Pune plant.
          </p>
        </section>

        {/* Five Cs */}
        <section className="mb-10">
          <h3 className="text-xl font-bold text-slate-900 mb-4 bg-slate-50 p-2 rounded">2. The 5 C's of Credit Analysis</h3>
          <div className="space-y-6 px-2">
            
            <div>
              <h4 className="font-bold text-slate-800 mb-1 text-base">Character (Management & Background)</h4>
              <p className="text-sm leading-relaxed text-slate-600">Management has strong industry experience. Promoter Rajiv Sharma has clean CIBIL score (785) and no adverse PEP matches. CFO Amit Desai was linked to a struck-off company in 2018, requiring minor monitoring.</p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-1 text-base">Capacity (Financial Repayment Ability)</h4>
              <p className="text-sm leading-relaxed text-slate-600">Company generated ₹38Cr revenue in FY24 with 18.5% margin. Strong GST vs Bank statement alignment. DSCR stands at 1.8x, indicating comfortable repayment capacity. Minor variance in Apr-24 GST returns.</p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-1 text-base">Capital (Skin in the game)</h4>
              <p className="text-sm leading-relaxed text-slate-600">Promoters hold 85% equity. Debt to Equity ratio is at a healthy 1.2x. Tangible net worth has increased by 12% YoY.</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-1 text-base">Collateral (Security offered)</h4>
              <p className="text-sm leading-relaxed text-slate-600">Primary security includes plant & machinery valued at ₹30Cr. Collateral coverage ratio sits comfortably at 1.4x for the recommended loan amount.</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-1 text-base">Conditions (Sectoral & Market Factors)</h4>
              <p className="text-sm leading-relaxed text-slate-600">Auto-ancillary sector is experiencing positive tailwinds due to EV adoption. Raw material cost volatility is a minor concern affecting margins. One pending vendor litigation (₹1.2Cr) exists but is unlikely to impact overall operations.</p>
            </div>
          </div>
        </section>

        {/* Final Recommendation */}
        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 bg-slate-50 p-2 rounded">3. Final Recommendation</h3>
          <div className="border border-fintech-success/30 bg-fintech-success/5 p-6 rounded-xl">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-black text-slate-900">RECOMMENDATION: APPROVE WITH REVISED LIMITS</h4>
              <div className="text-right">
                <div className="text-2xl font-bold text-fintech-success">₹45,000,000</div>
                <div className="text-xs font-semibold text-slate-500 uppercase">Sanction Amount</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              Based on the AI assessment score of 72/100, the proposal is recommended for approval subject to a reduced limit of ₹4.5Cr (vs requested ₹5Cr) to maintain optimal LTV ratio. Suggested ROI is 11.25% p.a. Condition precedent: NOC regarding the pending vendor litigation.
            </p>
          </div>

          <div className="mt-16 flex justify-between px-10">
            <div className="text-center">
              <div className="border-b border-slate-400 w-48 mb-2 h-10 content-end text-sm font-[cursive]">John Doe</div>
              <p className="text-sm font-semibold text-slate-700">Credit Officer</p>
            </div>
            <div className="text-center">
              <div className="border-b border-slate-400 w-48 mb-2 h-10 content-end text-sm font-[cursive]">AI System 1.4</div>
              <p className="text-sm font-semibold text-slate-700">Automated Signoff</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default CAMReport;
