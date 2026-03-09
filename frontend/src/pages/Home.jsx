import React from 'react';
import { Link } from 'react-router-dom';
import { FiUploadCloud, FiSearch, FiFileText, FiArrowRight, FiShield, FiTrendingUp } from 'react-icons/fi';

const features = [
  {
    icon: FiUploadCloud,
    title: 'Data Ingestor',
    description: 'Seamlessly upload GST, ITR, Bank Statements, and Annual Reports. Our AI instantly extracts and structures financial data.',
    color: 'bg-fintech-secondary'
  },
  {
    icon: FiSearch,
    title: 'Research Agent',
    description: 'AI autonomously scans millions of news articles, MCA filings, and legal databases to uncover hidden risks and disputes.',
    color: 'bg-fintech-warning'
  },
  {
    icon: FiFileText,
    title: 'CAM Generator',
    description: 'Auto-generate comprehensive Credit Appraisal Memos (CAM) in minutes, complete with 5Cs analysis and risk scoring.',
    color: 'bg-fintech-success'
  }
];

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar for Landing Page */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 bg-fintech-blue rounded-lg flex items-center justify-center text-white font-bold">IC</span>
            <span className="text-xl font-bold text-fintech-blue">Intelli-Credit</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-fintech-secondary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-fintech-secondary transition-colors">How it Works</a>
            <a href="#security" className="hover:text-fintech-secondary transition-colors">Security</a>
          </div>
          <Link to="/dashboard" className="text-sm font-medium text-fintech-blue hover:text-fintech-secondary transition-colors">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fintech-blue/10 text-fintech-blue text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fintech-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-fintech-blue"></span>
            </span>
            Next-Gen Underwriting Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8">
            AI Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-fintech-blue to-fintech-secondary">Credit Decisioning</span> <br className="hidden md:block" /> Engine
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Automate corporate credit appraisal using AI-driven research, financial analysis, and intelligent risk scoring. Make faster, safer lending decisions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 bg-fintech-blue hover:bg-fintech-secondary text-white rounded-xl font-medium shadow-lg shadow-fintech-blue/20 transition-all flex items-center justify-center gap-2 group"
            >
              Start Credit Analysis
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to assess risk</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our end-to-end platform automates the tedious parts of underwriting so your credit managers can focus on the final decision.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-fintech-blue/20 hover:shadow-xl hover:shadow-fintech-blue/5 transition-all">
                <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 bg-slate-900 text-white px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div className="p-4">
            <div className="text-4xl font-bold text-fintech-secondary mb-2">10x</div>
            <div className="text-slate-400">Faster Credit Appraisals</div>
          </div>
          <div className="p-4">
            <div className="text-4xl font-bold text-fintech-success mb-2">-40%</div>
            <div className="text-slate-400">Reduction in NPA Risk</div>
          </div>
          <div className="p-4">
            <div className="text-4xl font-bold text-fintech-blue mb-2">100+</div>
            <div className="text-slate-400">Data Sources Scanned</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
