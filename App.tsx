
import React, { useState } from 'react';
import { Layout, FileText, Settings, Activity, ChevronRight, Menu, X, Info } from 'lucide-react';
import { PageType } from './types';
import WorkflowPage from './components/WorkflowPage';
import DocsPage from './components/DocsPage';
import SettingsPage from './components/SettingsPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(PageType.WORKFLOW);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const NavItem = ({ id, icon: Icon, label }: { id: PageType, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentPage(id)}
      className={`flex items-center w-full px-4 py-3 mb-2 transition-all rounded-xl ${
        currentPage === id 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
          : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span className="font-medium">{label}</span>
      {currentPage === id && <ChevronRight className="w-4 h-4 ml-auto" />}
    </button>
  );

  return (
    <div className="flex h-screen overflow-hidden text-slate-900">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
            <Activity className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && <h1 className="text-xl font-bold tracking-tight">HouseAI Pro</h1>}
        </div>

        <nav className="flex-1 px-3">
          <NavItem id={PageType.WORKFLOW} icon={Layout} label="操作流程" />
          <NavItem id={PageType.DOCS} icon={FileText} label="帮助说明" />
          <NavItem id={PageType.SETTINGS} icon={Settings} label="系统设置" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full py-2 flex justify-center text-slate-400 hover:text-blue-600"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        <header className="sticky top-0 z-10 bg-white/70 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">控制台 /</span>
            <span className="font-semibold text-slate-800">
              {currentPage === PageType.WORKFLOW && '操作流程 (Workflow)'}
              {currentPage === PageType.DOCS && '帮助说明 (Docs)'}
              {currentPage === PageType.SETTINGS && '系统设置 (Settings)'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <Info size={14} /> 系统正常运行中
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {currentPage === PageType.WORKFLOW && <WorkflowPage />}
          {currentPage === PageType.DOCS && <DocsPage />}
          {currentPage === PageType.SETTINGS && <SettingsPage />}
        </div>
      </main>
    </div>
  );
};

export default App;
