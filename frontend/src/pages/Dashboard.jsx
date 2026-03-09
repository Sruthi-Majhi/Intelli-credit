import React from 'react';
import { FiTrendingUp, FiActivity, FiAlertCircle, FiFileText } from 'react-icons/fi';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';

const stats = [
  { title: 'Total Applications', value: '1,245', change: '+12%', icon: FiActivity, color: 'text-fintech-blue', bg: 'bg-fintech-blue/10' },
  { title: 'Pending Reviews', value: '38', change: '-4%', icon: FiFileText, color: 'text-fintech-warning', bg: 'bg-fintech-warning/10' },
  { title: 'High Risk Alerts', value: '12', change: '+2', icon: FiAlertCircle, color: 'text-fintech-risk', bg: 'bg-fintech-risk/10' },
  { title: 'Reports Generated', value: '842', change: '+18%', icon: FiTrendingUp, color: 'text-fintech-success', bg: 'bg-fintech-success/10' },
];

const recentApps = [
  { id: 'APP-001', company: 'Global Tech Industries', amount: '₹50,000,000', score: 85, status: 'Approved' },
  { id: 'APP-002', company: 'Pioneer Manufacturing', amount: '₹120,000,000', score: 42, status: 'High Risk' },
  { id: 'APP-003', company: 'Nexus Retail Ventures', amount: '₹30,000,000', score: 72, status: 'Under Review' },
  { id: 'APP-004', company: 'Apex Logistics Supply', amount: '₹85,000,000', score: 68, status: 'Pending Docs' },
];

const loanDistData = [
  { name: 'Jan', amount: 400 },
  { name: 'Feb', amount: 300 },
  { name: 'Mar', amount: 550 },
  { name: 'Apr', amount: 450 },
  { name: 'May', amount: 700 },
  { name: 'Jun', amount: 650 },
];

const riskTrendData = [
  { name: 'Week 1', avgScore: 65 },
  { name: 'Week 2', avgScore: 68 },
  { name: 'Week 3', avgScore: 74 },
  { name: 'Week 4', avgScore: 71 },
];

const StatusBadge = ({ status }) => {
  const styles = {
    'Approved': 'bg-fintech-success/10 text-fintech-success',
    'High Risk': 'bg-fintech-risk/10 text-fintech-risk',
    'Under Review': 'bg-fintech-blue/10 text-fintech-blue',
    'Pending Docs': 'bg-fintech-warning/10 text-fintech-warning',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
};

const Dashboard = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Credit Overview</h1>
        <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
          Download Summary
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-fintech-blue/20 transition-all">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                <span className={`text-xs font-medium ${stat.change.startsWith('+') ? 'text-fintech-success' : 'text-fintech-risk'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Loan Disbursement Trends</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={loanDistData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                <RechartsTooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="amount" fill="#1E3A8A" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Average Risk Score Trend</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Line type="monotone" dataKey="avgScore" stroke="#2563EB" strokeWidth={3} dot={{r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900">Recent Applications</h3>
          <button className="text-sm font-medium text-fintech-secondary hover:text-fintech-blue transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Application ID</th>
                <th className="px-6 py-4">Company Name</th>
                <th className="px-6 py-4">Requested Amount</th>
                <th className="px-6 py-4">Risk Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentApps.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{app.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{app.company}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium">{app.amount}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${app.score > 75 ? 'bg-fintech-success' : app.score > 50 ? 'bg-fintech-warning' : 'bg-fintech-risk'}`}
                          style={{ width: `${app.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{app.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={app.status} /></td>
                  <td className="px-6 py-4">
                    <button className="text-sm font-medium text-fintech-blue hover:text-fintech-secondary transition-colors">Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
