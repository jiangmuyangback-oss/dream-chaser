
import React from 'react';
import { TabType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="relative min-h-screen max-w-md mx-auto overflow-hidden flex flex-col gradient-bg shadow-2xl">
      {/* Status Bar Spacer */}
      <div className="h-12 w-full"></div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        {children}
      </main>

      {/* iOS Style Bottom Nav */}
      <nav className="ios-blur bg-black/40 border-t border-white/5 flex justify-around items-center py-3 pb-8 relative z-50">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'chat' ? 'text-primary scale-110' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <span className="material-icons-round text-[28px]">{activeTab === 'chat' ? 'chat_bubble' : 'chat_bubble_outline'}</span>
          <span className="text-[10px] font-medium">对话</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('memory')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'memory' ? 'text-primary scale-110' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <span className="material-icons-round text-[28px]">{activeTab === 'memory' ? 'auto_stories' : 'auto_stories'}</span>
          <span className="text-[10px] font-medium">回忆</span>
        </button>

        <button 
          onClick={() => setActiveTab('tracking')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'tracking' ? 'text-primary scale-110' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <span className="material-icons-round text-[28px]">analytics</span>
          <span className="text-[10px] font-medium">追踪</span>
        </button>

        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'settings' ? 'text-primary scale-110' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <span className="material-icons-round text-[28px]">{activeTab === 'settings' ? 'settings' : 'settings'}</span>
          <span className="text-[10px] font-medium">设置</span>
        </button>
      </nav>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] left-[-5%] w-48 h-48 bg-accent-purple/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default Layout;
