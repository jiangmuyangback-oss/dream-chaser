
import React from 'react';
import { DreamEntry } from '../types';

interface DreamDetailScreenProps {
  dream: DreamEntry;
  onBack: () => void;
}

const DreamDetailScreen: React.FC<DreamDetailScreenProps> = ({ dream, onBack }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-background-dark flex flex-col overflow-hidden">
      <nav className="ios-blur bg-black/80 border-b border-white/5 px-6 h-16 flex items-center justify-between sticky top-0 z-50">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-start text-slate-400 active:scale-90 transition-transform">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <div className="text-center">
          <h1 className="text-[15px] font-medium tracking-wide text-slate-100">{dream.date} 梦境详记</h1>
          <p className="text-[10px] tracking-[0.2em] text-mist-blue/60 font-medium">意识清明 · 肆阶</p>
        </div>
        <button className="w-10 h-10 flex items-center justify-end text-slate-400">
          <span className="material-icons-round">auto_stories</span>
        </button>
      </nav>

      <main className="flex-1 overflow-y-auto pt-8 pb-40 px-6 max-w-lg mx-auto hide-scrollbar">
        <div className="relative w-full h-56 mb-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
          <img src={dream.imageUrl} alt="Dream Visual" className="w-full h-full object-cover opacity-70 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 px-4 py-1.5 rounded-full inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-mist-blue shadow-[0_0_8px_rgba(165,180,252,0.8)]"></span>
              <span className="text-[11px] font-medium text-mist-blue tracking-widest uppercase">潜意识锚定中</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <span className="text-[11px] font-medium text-slate-500 tracking-[0.2em]">记录于 晨曦 08:30</span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent"></div>
        </div>

        <article className="space-y-8 px-2">
          <h2 className="text-2xl font-serif text-white mb-4">{dream.title}</h2>
          <p className="text-[18px] text-slate-200 font-serif leading-[2.2] tracking-wide">
            {dream.content}
          </p>
          
          {dream.analysis && (
            <p className="text-[18px] text-slate-400 font-serif leading-[2.2] border-l-2 border-primary/20 pl-6 italic bg-primary/5 py-4 rounded-r-xl">
              {dream.analysis}
            </p>
          )}
        </article>

        {dream.questions && (
          <section className="mt-16 space-y-10">
            <div className="flex items-center gap-3">
              <span className="material-icons-round text-primary">flare</span>
              <h2 className="text-xs font-bold tracking-[0.3em] text-primary uppercase">梦境回响</h2>
            </div>
            <div className="space-y-12">
              {dream.questions.map((q, i) => (
                <div key={i} className="group">
                  <div className="flex gap-4 mb-4">
                    <span className="text-[11px] text-mist-blue/40 font-mono mt-1">Q{i+1}.</span>
                    <p className="text-[15px] font-medium text-slate-100 leading-relaxed">{q.q}</p>
                  </div>
                  <div className="ml-10 relative">
                    <div className="absolute left-[-20px] top-0 bottom-0 w-[1px] bg-slate-800"></div>
                    <p className="text-[15px] text-slate-400 leading-relaxed font-light">{q.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 ios-blur border-t border-white/5 p-6 pb-12">
        <div className="max-w-lg mx-auto flex gap-4">
          <button className="flex-[2] bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary font-medium py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
            <span className="material-icons-round text-[20px]">share</span>
            <span className="text-[14px] tracking-widest">分享梦境</span>
          </button>
          <button className="flex-1 border border-slate-800 text-slate-500 py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all">
            <span className="material-icons-round text-[20px]">delete_outline</span>
            <span className="text-[14px] tracking-widest">移除</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default DreamDetailScreen;
