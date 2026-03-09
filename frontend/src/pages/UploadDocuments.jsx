import React, { useState } from 'react';
import { FiUploadCloud, FiFile, FiCheckCircle, FiX, FiCheck } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const docCategories = [
  'GST Returns',
  'ITR Files',
  'Bank Statements',
  'Annual Reports',
  'Financial Statements'
];

const UploadDocuments = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: 'GST_Returns_FY23.pdf', category: 'GST Returns', progress: 100, status: 'completed' },
    { id: 2, name: 'HDFC_Bank_Stmt_Q1-Q4.csv', category: 'Bank Statements', progress: 100, status: 'completed' }
  ]);
  const [activeCategory, setActiveCategory] = useState(docCategories[0]);

  // Simulated upload on drag drop
  const handleDrop = (e) => {
    e.preventDefault();
    const newFile = {
      id: Date.now(),
      name: `Document_${Date.now()}.pdf`,
      category: activeCategory,
      progress: 45, // Simulating in-progress upload
      status: 'uploading'
    };
    setUploadedFiles([...uploadedFiles, newFile]);

    // Simulate complete
    setTimeout(() => {
      setUploadedFiles(prev => 
        prev.map(f => f.id === newFile.id ? { ...f, progress: 100, status: 'completed' } : f)
      );
    }, 2000);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const removeFile = (id) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Upload Documents</h1>
          <p className="text-slate-500 mt-1">Upload financial and statutory documents for Data Ingestor analysis.</p>
        </div>
        <button 
          onClick={() => navigate('/analysis')}
          className="px-6 py-2.5 bg-fintech-success hover:bg-emerald-600 text-white rounded-xl font-medium shadow-sm transition-colors flex items-center gap-2"
        >
          <FiCheck /> Start Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {docCategories.map(cat => {
            const count = uploadedFiles.filter(f => f.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between
                  ${activeCategory === cat 
                    ? 'bg-fintech-blue text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
              >
                {cat}
                {count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${activeCategory === cat ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Upload Area */}
        <div className="lg:col-span-3 space-y-6">
          <div 
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-slate-300 bg-white hover:bg-slate-50 rounded-2xl p-12 flex flex-col items-center justify-center transition-colors cursor-pointer"
          >
            <div className="w-16 h-16 bg-primary-50 text-fintech-secondary rounded-full flex items-center justify-center mb-4">
              <FiUploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Drag and drop files here</h3>
            <p className="text-sm text-slate-500 text-center max-w-sm mb-6">
              Upload {activeCategory} documents. <br /> Supported formats: PDF, CSV, XLSX, XML. Max 50MB.
            </p>
            <button className="px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors">
              Browse Files
            </button>
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <h4 className="font-semibold text-slate-700 text-sm">Uploaded Documents</h4>
              </div>
              <ul className="divide-y divide-slate-100">
                {uploadedFiles.map((file) => (
                  <li key={file.id} className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 text-fintech-secondary flex items-center justify-center shrink-0">
                      <FiFile className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-sm font-medium text-slate-900 truncate pr-4">{file.name}</p>
                        <button onClick={() => removeFile(file.id)} className="text-slate-400 hover:text-fintech-risk p-1 rounded-md transition-colors">
                          <FiX className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium">{file.category}</span>
                        {file.status === 'uploading' ? (
                          <div className="flex-1 max-w-[150px] flex items-center gap-2">
                            <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-fintech-secondary rounded-full" style={{width: `${file.progress}%`}}></div>
                            </div>
                            <span>{file.progress}%</span>
                          </div>
                        ) : (
                          <span className="flex items-center gap-1 text-fintech-success font-medium">
                            <FiCheckCircle /> Completed
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadDocuments;
