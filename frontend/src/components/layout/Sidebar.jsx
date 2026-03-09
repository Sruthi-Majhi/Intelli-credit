import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiFilePlus, FiUploadCloud, FiSearch, FiAlertTriangle, FiFileText, FiShield } from 'react-icons/fi';
import clsx from 'clsx';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: FiHome },
  { name: 'New Application', path: '/apply', icon: FiFilePlus },
  { name: 'Upload Documents', path: '/upload', icon: FiUploadCloud },
  { name: 'Research Agent', path: '/research', icon: FiSearch },
  { name: 'Due Diligence', path: '/diligence', icon: FiShield },
  { name: 'Risk Assessment', path: '/risk', icon: FiAlertTriangle },
  { name: 'CAM Reports', path: '/cam', icon: FiFileText },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full">
      <div className="h-16 flex items-center px-6 border-b border-slate-200">
        <Link to="/" className="text-xl font-bold text-fintech-blue flex items-center gap-2">
          <span className="w-8 h-8 bg-fintech-blue rounded-lg flex items-center justify-center text-white">IC</span>
          Intelli-Credit
        </Link>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive 
                  ? 'bg-primary-50 text-fintech-secondary' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon className={clsx('w-5 h-5', isActive ? 'text-fintech-secondary' : 'text-slate-400')} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
