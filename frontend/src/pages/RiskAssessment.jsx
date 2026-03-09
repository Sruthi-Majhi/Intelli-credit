import React from 'react';
import { FiCheckCircle, FiAlertTriangle, FiArrowRight, FiInfo } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const xaiFactors = [
  { factor: 'Strong GST revenue alignment', impact: 'Positive', impactScore: '+15' },
  { factor: 'Good profit margins (18.5%)', impact: 'Positive', impactScore: '+10' },
  { factor: 'Adequate collateral coverage', impact: 'Positive', impactScore: '+5' },
  { factor: 'Pending litigation (Vendor dispute)', impact: 'Negative', impactScore: '-8' },
  { factor: 'Short term liquidity dropping', impact: 'Negative', impactScore: '-5' },
];

const RiskAssessment = () => {
  const navigate = useNavigate();
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Risk Assessment & Decision</h1>
        <p className="text-slate-500 mt-1">Final AI-generated risk score and loan recommendation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Risk Score Gauge Panel */}
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Overall Risk Score</h3>
          
          <div className="relative w-48 h-48 mb-8">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle className="text-slate-100 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent"></circle>
              {/* Stroke Dash Array: circumferece is 2*pi*r = ~251. 72% of 251 = 180 */}
              <circle className="text-fintech-warning stroke-current" strokeWidth="8" strokeLinecap="round" cx="50" cy="50" r="40" fill="transparent" strokeDasharray="180 251" strokeDashoffset="0" transform="rotate(-90 50 50)"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-slate-800">72</span>
              <span className="text-sm text-slate-400 mt-1">/ 100</span>
            </div>
          </div>

          <div className="bg-fintech-warning/10 text-fintech-warning px-4 py-2 rounded-lg font-bold text-lg mb-2">
            Moderate Risk
          </div>
          <p className="text-sm text-slate-500 px-4">The applicant demonstrates strong financials but has minor legal overhangs.</p>
        </div>

        {/* Loan Recommendation Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-fintech-blue">
            <h3 className="text-lg font-bold text-slate-900 mb-6">AI Loan Recommendation</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-2">Suggested Loan Limit</p>
                <div className="text-3xl font-bold text-fintech-blue">₹45,000,000</div>
                <p className="text-sm text-slate-500 mt-2">Maximum eligible exposure based on DSCR and LTV ratios.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-2">Suggested Interest Rate</p>
                <div className="text-3xl font-bold text-fintech-blue">11.25% <span className="text-lg text-slate-400 font-medium">p.a.</span></div>
                <p className="text-sm text-slate-500 mt-2">Priced incorporating a 1.5% premium for moderate risk profile.</p>
              </div>
            </div>
          </div>

          {/* Explainable AI */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <FiInfo className="text-fintech-secondary" />
              <h3 className="text-lg font-bold text-slate-900">Explainable AI (Reasoning)</h3>
            </div>
            <div className="space-y-3">
              {xaiFactors.map((factor, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    {factor.impact === 'Positive' 
                      ? <FiCheckCircle className="text-fintech-success w-5 h-5 shrink-0" />
                      : <FiAlertTriangle className="text-fintech-risk w-5 h-5 shrink-0" />}
                    <span className="font-medium text-slate-800 text-sm md:text-base">{factor.factor}</span>
                  </div>
                  <div className={`font-bold ${factor.impact === 'Positive' ? 'text-fintech-success' : 'text-fintech-risk'}`}>
                    {factor.impactScore}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <div className="flex justify-end pt-4">
        <button 
          onClick={() => navigate('/cam')}
          className="px-8 py-4 bg-fintech-blue hover:bg-fintech-secondary text-white rounded-xl font-bold shadow-lg shadow-fintech-blue/20 transition-all flex items-center gap-2"
        >
          Generate CAM Report <FiArrowRight />
        </button>
      </div>
    </div>
  );
};

export default RiskAssessment;
