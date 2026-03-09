import React, { useState } from 'react';
import { FiSave, FiEdit3, FiUsers, FiSettings, FiAlertTriangle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const DueDiligence = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    factoryNotes: '',
    managementSummary: '',
    capacity: '75%',
    riskNotes: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/risk');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Credit Officer Observations</h1>
        <p className="text-slate-500 mt-1">Input manual due diligence findings to supplement the AI analysis.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-8">
          
          {/* Factory Visit */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <FiEdit3 className="text-fintech-secondary" /> Factory / Site Visit Notes
            </label>
            <textarea 
              name="factoryNotes"
              rows="4"
              value={formData.factoryNotes}
              onChange={handleChange}
              placeholder="Record observations regarding machinery condition, inventory levels, labor force, etc."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors resize-none"
            />
          </div>

          {/* Management Interview */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <FiUsers className="text-fintech-secondary" /> Management Interview Summary
            </label>
            <textarea 
              name="managementSummary"
              rows="3"
              value={formData.managementSummary}
              onChange={handleChange}
              placeholder="Summarize key takeaways from discussions with the promoters and key management personnel."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors resize-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Operational Capacity */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <FiSettings className="text-fintech-secondary" /> Observed Operational Capacity
              </label>
              <select 
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-secondary/50 focus:border-fintech-secondary transition-colors appearance-none"
              >
                <option value="100%">100% (Full Capacity)</option>
                <option value="75%">~ 75% Capacity</option>
                <option value="50%">~ 50% Capacity</option>
                <option value="25%">Below 25% Capacity</option>
              </select>
            </div>

            {/* Risk Notes */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <FiAlertTriangle className="text-fintech-risk" /> Manual Risk Flags
              </label>
              <textarea 
                name="riskNotes"
                rows="2"
                value={formData.riskNotes}
                onChange={handleChange}
                placeholder="Any red flags or concerns not captured by the AI engine."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fintech-risk/50 focus:border-fintech-risk/50 transition-colors resize-none"
              />
            </div>
          </div>

        </div>

        <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">
          <button type="button" className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors">
            Save Draft
          </button>
          <button type="submit" className="px-6 py-3 bg-fintech-blue hover:bg-fintech-secondary text-white rounded-xl font-medium shadow-md transition-colors flex items-center gap-2">
            <FiSave /> Submit Observations
          </button>
        </div>
      </form>
    </div>
  );
};

export default DueDiligence;
