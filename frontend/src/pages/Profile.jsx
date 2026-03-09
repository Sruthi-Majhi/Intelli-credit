import React from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiBriefcase, FiShield, FiSettings, FiActivity } from 'react-icons/fi';

const Profile = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Credit Manager Profile</h1>
          <p className="text-slate-500 mt-1">Manage your account settings and view appraisal history.</p>
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2 transition-colors">
          <FiSettings /> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: ID Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
            <div className="h-24 bg-gradient-to-r from-fintech-blue to-fintech-secondary"></div>
            <div className="px-6 flex flex-col items-center">
              <div className="w-24 h-24 bg-white p-1 rounded-full -mt-12 mb-4 shadow-md">
                <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-3xl font-bold text-slate-400">
                  JD
                </div>
              </div>
              <h2 className="text-xl font-bold text-slate-900">John Doe</h2>
              <p className="text-sm font-medium text-fintech-secondary mb-1">Senior Credit Manager</p>
              <div className="flex items-center gap-1 text-xs text-slate-500 mb-6 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <FiShield className="text-fintech-success" />
                ID: CM-84920
              </div>
            </div>
            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <FiMail className="w-4 h-4 text-slate-400" />
                johndoe@intellicredit.bank
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <FiPhone className="w-4 h-4 text-slate-400" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <FiMapPin className="w-4 h-4 text-slate-400" />
                Mumbai Hub, India
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <FiBriefcase className="text-slate-400" /> Department
            </h3>
            <p className="text-sm text-slate-600">Corporate Banking & Mid-Market Enterprise (MME)</p>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Sanction Limits</h4>
              <p className="text-sm font-medium text-slate-900">Up to ₹50,000,000</p>
            </div>
          </div>
        </div>

        {/* Right Column: Activity Insights */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">142</div>
              <div className="text-xs font-medium text-slate-500 uppercase">Appraisals YTD</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-fintech-success mb-1">94%</div>
              <div className="text-xs font-medium text-slate-500 uppercase">Approval Rate</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-fintech-blue mb-1">1.2<span className="text-lg"> days</span></div>
              <div className="text-xs font-medium text-slate-500 uppercase">Avg TAT</div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <FiActivity className="text-fintech-secondary" /> Recent Activity Log
              </h3>
              <button className="text-sm font-medium text-fintech-secondary hover:text-fintech-blue transition-colors">View Full History</button>
            </div>
            <div className="p-6">
              <div className="relative border-l-2 border-slate-100 ml-3 space-y-6">
                
                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-fintech-success rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <p className="text-xs text-slate-400 mb-1">Today, 10:45 AM</p>
                  <p className="text-sm text-slate-800"><span className="font-semibold">Approved CAM Report</span> for Acme Corp Ltd. (IC-2024-9982)</p>
                </div>

                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-fintech-blue rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <p className="text-xs text-slate-400 mb-1">Yesterday, 14:20 PM</p>
                  <p className="text-sm text-slate-800"><span className="font-semibold">Initiated AI Analysis</span> for Pioneer Manufacturing</p>
                </div>

                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-fintech-warning rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <p className="text-xs text-slate-400 mb-1">Oct 22, 09:15 AM</p>
                  <p className="text-sm text-slate-800"><span className="font-semibold">Flagged application</span> for Nexus Retail Ventures citing matching promoter risk.</p>
                </div>

                 <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-slate-300 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <p className="text-xs text-slate-400 mb-1">Oct 20, 16:00 PM</p>
                  <p className="text-sm text-slate-800"><span className="font-semibold">Logged In</span> from IP 192.168.1.4</p>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
