import React from 'react';
import { FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiDollarSign, FiActivity } from 'react-icons/fi';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

const revenueData = [
  { year: '2020', revenue: 15 },
  { year: '2021', revenue: 18 },
  { year: '2022', revenue: 22 },
  { year: '2023', revenue: 29 },
  { year: '2024', revenue: 38 },
];

const comparisonData = [
  { month: 'Jan', gst: 4.2, bank: 4.5 },
  { month: 'Feb', gst: 3.8, bank: 3.9 },
  { month: 'Mar', gst: 5.1, bank: 4.8 },
  { month: 'Apr', gst: 4.6, bank: 4.2 },
  { month: 'May', gst: 5.5, bank: 5.5 },
];

const metrics = [
  { label: 'Debt to Equity', value: '1.2x', status: 'healthy', icon: FiActivity },
  { label: 'Profit Margin', value: '18.5%', status: 'healthy', icon: FiTrendingUp },
  { label: 'Cash Flow Strength', value: 'Moderate', status: 'warning', icon: FiDollarSign },
];

const riskFlags = [
  { id: 1, title: 'Revenue Mismatch Detected', desc: '15% variance between GST returns and Bank statement deposits in April.', severity: 'high' },
  { id: 2, title: 'High Short Term Liabilities', desc: 'Current ratio dropped below 1.0 in the last quarter.', severity: 'medium' },
  { id: 3, title: 'Frequent Overdrafts', desc: 'Account overdrawn 4 times in the past 6 months.', severity: 'medium' },
];

const Analysis = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Financial Analysis</h1>
          <p className="text-slate-500 mt-1">Acme Corp Ltd. • Data extracted from uploaded documents</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Export Data</button>
          <button className="px-4 py-2 bg-fintech-blue text-white rounded-lg text-sm font-medium hover:bg-fintech-secondary">View Source Files</button>
        </div>
      </div>

      {/* Financial Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((m, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{m.label}</p>
              <h3 className={`text-2xl font-bold ${m.status === 'healthy' ? 'text-slate-900' : 'text-fintech-warning'}`}>{m.value}</h3>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${m.status === 'healthy' ? 'bg-fintech-success/10 text-fintech-success' : 'bg-fintech-warning/10 text-fintech-warning'}`}>
              <m.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6">5-Year Revenue Trend (₹ Crores)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dx={-10} />
                <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GST vs Bank Statement */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6">GST vs Bank Deposits (₹ Crores)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dx={-10} />
                <RechartsTooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                <Bar dataKey="gst" name="GST Filed" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="bank" name="Bank Deposits" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Risk Flags Panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-red-50/30 flex items-center gap-3">
          <FiAlertTriangle className="text-fintech-risk w-6 h-6" />
          <h3 className="text-lg font-bold text-slate-900">AI Risk Flags detected</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {riskFlags.map(flag => (
              <div key={flag.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-4">
                <div className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${flag.severity === 'high' ? 'bg-fintech-risk' : 'bg-fintech-warning'}`}></div>
                <div>
                  <h4 className="font-semibold text-slate-900">{flag.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{flag.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
