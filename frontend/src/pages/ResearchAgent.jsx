import React from 'react';
import { FiGlobe, FiBriefcase, FiAlertOctagon, FiUsers, FiExternalLink } from 'react-icons/fi';

const intelData = {
  news: [
    { source: 'Economic Times', date: '2 days ago', title: 'Acme Corp secures massive ₹500Cr contract from Govt', sentiment: 'positive' },
    { source: 'Business Standard', date: '1 month ago', title: 'Supply chain constraints hit Acme\'s Q3 margins', sentiment: 'negative' },
  ],
  legal: [
    { caseNo: 'CS/1209/2023', court: 'Delhi High Court', status: 'Pending', desc: 'Vendor dispute regarding unpaid invoices of ₹1.2Cr.' },
    { caseNo: 'W.P. 402/2021', court: 'Supreme Court', status: 'Resolved', desc: 'Favorable ruling in environmental compliance matter.' },
  ],
  sector: [
    { trend: 'Raw Material Costs', impact: 'Negative', detail: 'Steel prices increased by 12% in Q1' },
    { trend: 'EV Adoption', impact: 'Positive', detail: 'Growing demand for auto-ancillary products' },
  ],
  promoters: [
    { name: 'Rajiv Sharma (MD)', matched: false, note: 'Clean background check. No PEP match.' },
    { name: 'Amit Desai (CFO)', matched: true, note: 'Associated with a struck-off company in 2018.' },
  ]
};

const ResearchAgent = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Research Agent Intelligence</h1>
        <p className="text-slate-500 mt-1">Autonomous OSINT gathered from 100+ public sources, news, and legal databases.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Company News */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-fintech-blue/10 text-fintech-blue rounded-lg"><FiGlobe /></div>
            <h3 className="font-bold text-slate-900">Company News & Sentiment</h3>
          </div>
          <div className="p-5 space-y-4">
            {intelData.news.map((n, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-fintech-blue">{n.source}</span>
                    <span className="text-xs text-slate-400">• {n.date}</span>
                  </div>
                  <h4 className="font-medium text-slate-800">{n.title}</h4>
                </div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-medium h-fit ${n.sentiment === 'positive' ? 'bg-fintech-success/10 text-fintech-success' : 'bg-fintech-risk/10 text-fintech-risk'}`}>
                  {n.sentiment}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal & Disputes */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-fintech-risk/10 text-fintech-risk rounded-lg"><FiAlertOctagon /></div>
            <h3 className="font-bold text-slate-900">Legal & Disputes</h3>
          </div>
          <div className="p-5 space-y-4">
            {intelData.legal.map((l, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-sm font-bold text-slate-800">{l.caseNo}</span>
                    <span className="text-xs text-slate-500 ml-2">{l.court}</span>
                  </div>
                  <span className={`text-xs font-semibold ${l.status === 'Pending' ? 'text-fintech-warning' : 'text-fintech-success'}`}>{l.status}</span>
                </div>
                <p className="text-sm text-slate-600">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sector Insights */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-fintech-warning/10 text-fintech-warning rounded-lg"><FiBriefcase /></div>
            <h3 className="font-bold text-slate-900">Sectoral Trends</h3>
          </div>
          <div className="p-5 space-y-4">
            {intelData.sector.map((s, i) => (
              <div key={i} className="flex items-start gap-4 p-4 border-b border-slate-100 last:border-0 last:pb-0">
                <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${s.impact === 'Positive' ? 'bg-fintech-success' : 'bg-fintech-risk'}`}></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{s.trend}</h4>
                  <p className="text-sm text-slate-500 mt-1">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promoter Background */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center gap-3">
            <div className="p-2 bg-primary-100 text-fintech-blue rounded-lg"><FiUsers /></div>
            <h3 className="font-bold text-slate-900">Promoter Background Matches</h3>
          </div>
          <div className="p-5 space-y-4">
            {intelData.promoters.map((p, i) => (
              <div key={i} className={`p-4 rounded-xl border ${p.matched ? 'bg-fintech-warning/5 border-fintech-warning/20' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-bold text-slate-900">{p.name}</span>
                  {p.matched && <span className="px-2 py-0.5 bg-fintech-warning text-white text-[10px] uppercase font-bold rounded">Alert</span>}
                </div>
                <p className="text-sm text-slate-600">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ResearchAgent;
