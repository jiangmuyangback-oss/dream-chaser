
import React from 'react';

const SettingsScreen: React.FC = () => {
  return (
    <div className="flex flex-col h-full px-5 pt-12 pb-32 overflow-y-auto hide-scrollbar">
      <header className="py-8 flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">设置</h1>
        <p className="text-slate-400 text-[15px] font-medium">构建你的私密梦境空间</p>
      </header>

      <div className="bg-ios-gray/40 rounded-2xl p-4 mb-8 flex items-center gap-4 border border-white/5">
        <div className="w-14 h-14 rounded-full overflow-hidden relative border border-white/10">
          <img alt="Profile" className="w-full h-full object-cover" src="https://picsum.photos/seed/user1/200" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold leading-tight">Luna Sterling</h2>
          <p className="text-slate-500 text-xs mt-0.5">luna.dreams@icloud.com</p>
        </div>
        <span className="material-icons-round text-slate-500">chevron_right</span>
      </div>

      <div className="mb-9">
        <h3 className="px-1 mb-2.5 text-[13px] font-medium text-slate-500 uppercase tracking-widest">隐私与安全</h3>
        <div className="bg-ios-gray/40 rounded-2xl overflow-hidden border border-white/5">
          <div className="flex items-center justify-between p-4 border-b border-white/5">
            <div className="flex items-center gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                <span className="material-icons-round text-primary text-[20px]">fingerprint</span>
              </div>
              <span className="text-[16px] font-medium">面容与隐私守护</span>
            </div>
            <div className="w-12 h-6 bg-primary rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                <span className="material-icons-round text-blue-400 text-[20px]">cloud_sync</span>
              </div>
              <span className="text-[16px] font-medium">iCloud 云端同步</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-500 text-sm">实时</span>
              <span className="material-icons-round text-slate-500/40">chevron_right</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-9">
        <h3 className="px-1 mb-2.5 text-[13px] font-medium text-slate-500 uppercase tracking-widest">智能交互</h3>
        <div className="bg-ios-gray/40 rounded-2xl overflow-hidden border border-white/5">
          <div className="flex items-center justify-between p-4 border-b border-white/5">
            <div className="flex items-center gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
                <span className="material-icons-round text-indigo-400 text-[20px]">psychology</span>
              </div>
              <span className="text-[16px] font-medium">AI 灵感解析</span>
            </div>
            <div className="w-12 h-6 bg-primary rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full bg-ios-gray/40 text-red-400 font-semibold py-4 rounded-2xl border border-white/5 active:bg-ios-gray/60 transition-all duration-200">
        退出登录
      </button>
      
      <div className="text-center py-8">
        <p className="text-[11px] text-slate-600 font-bold tracking-[0.2em] uppercase mb-1">Dreamscape v2.4.5</p>
        <p className="text-[11px] text-slate-700">带着宇宙的愿景用心打造</p>
      </div>
    </div>
  );
};

export default SettingsScreen;
