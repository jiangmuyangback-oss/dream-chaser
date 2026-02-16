
import React, { useState } from 'react';
import { DreamEntry } from '../types';
import { fetchDreams } from '../services/geminiService';

interface MemoryScreenProps {
  onSelectDream: (dream: DreamEntry) => void;
}

const MemoryScreen: React.FC<MemoryScreenProps> = ({ onSelectDream }) => {
  const [dreams, setDreams] = useState<DreamEntry[]>([]);
  const [tagInputs, setTagInputs] = useState<{ [key: string]: string }>({});

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  useEffect(() => {
    loadDreams();
  }, []);

  const loadDreams = async () => {
    const data = await fetchDreams();
    setDreams(data);
  };

  const handleAddTag = (dreamId: string, tag: string) => {
    if (!tag.trim()) return;
    // Note: In a real app, we should update backend here too.
    // For now, we update local state (optimistic) or implement update API.
    // simpler to just update local for this demo unless we add update endpoint.
    setDreams(prev => prev.map(d => {
      if (d.id === dreamId) {
        if (d.tags?.includes(tag.trim())) return d;
        return { ...d, tags: [...(d.tags || []), tag.trim()] };
      }
      return d;
    }));
    setTagInputs(prev => ({ ...prev, [dreamId]: '' }));
  };

  const handleRemoveTag = (dreamId: string, tagToRemove: string) => {
    setDreams(prev => prev.map(d => {
      if (d.id === dreamId) {
        return { ...d, tags: d.tags?.filter(t => t !== tagToRemove) };
      }
      return d;
    }));
  };

  return (
    <div className="flex flex-col h-full px-6 pt-12 pb-24 overflow-y-auto hide-scrollbar">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">梦境回忆</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="material-icons-round">settings</span>
        </button>
      </header>

      <div className="p-1 bg-white/5 rounded-xl mb-8 flex">
        <div className="flex-1 py-2 text-sm font-semibold text-center rounded-lg bg-primary text-white shadow-sm">
          时间回溯
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 px-2">
        <button className="p-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <div className="text-center">
          <h2 className="text-lg font-bold">2023年10月</h2>
          <p className="text-[10px] uppercase tracking-widest text-primary/60 font-bold">月相周期 12</p>
        </div>
        <button className="p-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">chevron_right</span>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-4 mb-8">
        {weekDays.map(d => (
          <div key={d} className="text-center text-xs font-bold text-slate-500 tracking-tighter">{d}</div>
        ))}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={`empty-${i}`} className="text-center py-2 text-slate-700 opacity-50">28</div>
        ))}
        {days.map(d => {
          const hasDream = d === 1 || d === 3 || d === 5 || d === 8 || d === 10 || d === 13;
          const isToday = d === 10;
          return (
            <div key={d} className="relative flex flex-col items-center group cursor-pointer">
              {isToday && <div className="absolute inset-0 top-0.5 mx-auto w-8 h-8 rounded-full border border-primary/40 bg-primary/10"></div>}
              <span className={`text-sm font-medium py-2 relative z-10 ${isToday ? 'text-primary font-bold' : 'text-slate-300'}`}>{d}</span>
              {hasDream && <div className={`w-1 h-1 rounded-full bg-primary ${isToday ? 'opacity-100' : 'opacity-40'} shadow-[0_0_8px_#7f19e6]`}></div>}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">昨夜梦境</h3>
        {dreams.map(dream => (
          <div
            key={dream.id}
            onClick={() => onSelectDream(dream)}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3 mb-4 active:scale-[0.98] transition-all cursor-pointer overflow-hidden"
          >
            <div className="flex gap-4 items-center">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-800">
                <img src={dream.imageUrl} alt={dream.title} className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-semibold truncate pr-2">{dream.title}</h4>
                  <span className="text-[10px] text-slate-500 whitespace-nowrap">{dream.date}</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{dream.content}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {dream.tags.map(tag => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/20 font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTag(dream.id, tag);
                  }}
                >
                  {tag}
                  <span className="material-icons-round text-[12px] opacity-60 hover:opacity-100 transition-opacity">close</span>
                </span>
              ))}
              <div
                className="relative flex-1 min-w-[60px]"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  type="text"
                  placeholder="添加标签..."
                  className="w-full bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-[10px] text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-primary/40 focus:bg-primary/5 transition-all"
                  value={tagInputs[dream.id] || ''}
                  onChange={(e) => setTagInputs(prev => ({ ...prev, [dream.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAddTag(dream.id, tagInputs[dream.id] || '');
                    }
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemoryScreen;
