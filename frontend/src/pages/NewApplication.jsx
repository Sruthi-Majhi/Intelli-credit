import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiBriefcase, FiDollarSign, FiCalendar, FiHash } from 'react-icons/fi';

const NewApplication = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    cinNumber: '',
    sector: '',
    loanAmount: '',
    yearsOperation: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate navigation to upload area
    navigate('/upload');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">New Loan Application</h1>
        <p className="text-slate-500 mt-1">Enter company details to initiate a new credit appraisal.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Company Name */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-700">Company Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiBriefcase className="text-slate-400" />
                </div>
                <input 
                  type="text" 
                  name="companyName"
                  required
                  placeholder="e.g. Acme Corp Ltd."
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors"
                />
              </div>
            </div>

            {/* CIN Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">CIN Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiHash className="text-slate-400" />
                </div>
                <input 
                  type="text" 
                  name="cinNumber"
                  required
                  placeholder="L01631KA2010PTC096843"
                  value={formData.cinNumber}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors"
                />
              </div>
            </div>

            {/* Industry Sector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Industry Sector</label>
              <select 
                name="sector"
                required
                value={formData.sector}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors appearance-none"
              >
                <option value="" disabled>Select Sector</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="IT & Services">IT & Services</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Retail">Retail</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>

            {/* Loan Amount */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Loan Amount Requested (INR)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiDollarSign className="text-slate-400" />
                </div>
                <input 
                  type="number" 
                  name="loanAmount"
                  required
                  placeholder="50000000"
                  value={formData.loanAmount}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors"
                />
              </div>
            </div>

            {/* Years of Operation */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Years of Operation</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiCalendar className="text-slate-400" />
                </div>
                <input 
                  type="number" 
                  name="yearsOperation"
                  required
                  placeholder="e.g. 15"
                  value={formData.yearsOperation}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors"
                />
              </div>
            </div>
            
          </div>

          <div className="pt-6 flex justify-end border-t border-slate-100">
            <button 
              type="submit"
              className="px-6 py-3 bg-fintech-blue hover:bg-fintech-secondary text-white rounded-xl font-medium shadow-md transition-colors flex items-center gap-2"
            >
              Next → Upload Documents
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewApplication;
