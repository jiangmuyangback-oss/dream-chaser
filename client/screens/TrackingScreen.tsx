
import React, { useState, useEffect, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { DreamEntry } from '../types';
import { fetchDreams } from '../services/geminiService';

const TrackingScreen: React.FC = () => {
  const [dreams, setDreams] = useState<DreamEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDreams().then(data => {
      setDreams(data);
      setLoading(false);
    });
  }, []);

  const moodData = useMemo(() => {
    const counts: Record<string, number> = {};
    dreams.forEach(d => {
      if (d.mood) counts[d.mood] = (counts[d.mood] || 0) + 1;
    });
    const total = dreams.length || 1;
    return Object.entries(counts).map(([name, count], index) => ({
      name,
      value: Math.round((count / total) * 100),
      color: ['#8884d8', '#83a6ed', '#8dd1e1', '#82ca9d', '#a4de6c'][index % 5]
    }));
  }, [dreams]);

  // Simple theme nodes simulation based on tags
  const themeNodes = useMemo(() => {
    const counts: Record<string, number> = {};
    dreams.forEach(d => {
      d.tags?.forEach(t => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1]) // Sort by count desc
      .slice(0, 6) // Top 6 tags
      .map(([name, count], index) => ({
        name,
        count,
        color: ['#ff7300', '#387908', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57'][index % 6]
      }));
  }, [dreams]);

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-[#0f0914]">
      {/* Background Star Field */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.2
            }}
          ></div>
        ))}
      </div>

      <header className="sticky top-0 z-50 ios-blur bg-black/30 border-b border-primary/10 px-6 pt-12 pb-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight">梦境追踪</h1>
          <button className="p-2 rounded-full bg-primary/10 text-primary">
            <span className="material-icons-round">insights</span>
          </button>
        </div>
        <div className="bg-primary/5 p-1 rounded-xl flex items-center gap-1 mb-4">
          <button className="flex-1 py-1.5 text-sm font-medium rounded-lg text-slate-400">列表</button>
          <button className="flex-1 py-1.5 text-sm font-medium rounded-lg bg-primary text-white shadow-lg">图谱</button>
        </div>
      </header>

      <main className="flex-1 relative p-6 overflow-y-auto hide-scrollbar">
        {loading ? (
          <div className="text-center text-slate-500 py-10">Searching dreams...</div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 h-[300px] mb-8 relative">
              {themeNodes.map((node, idx) => (
                <div
                  key={node.name}
                  className="flex items-center justify-center"
                  style={{
                    gridColumn: idx % 3 === 0 ? 'span 2' : 'span 1',
                  }}
                >
                  <div
                    className="rounded-full border flex flex-col items-center justify-center backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
                    style={{
                      width: Math.min(node.count * 10 + 40, 100) + 'px', // Limit max size
                      height: Math.min(node.count * 10 + 40, 100) + 'px',
                      backgroundColor: `${node.color}20`,
                      borderColor: `${node.color}40`,
                      boxShadow: `0 0 20px ${node.color}10`
                    }}
                  >
                    <p className="text-sm font-bold text-white tracking-wide">{node.name}</p>
                    <p className="text-[8px] uppercase tracking-widest opacity-60">{node.count} 次</p>
                  </div>
                </div>
              ))}
              {themeNodes.length === 0 && (
                <div className="col-span-2 flex items-center justify-center text-slate-500 text-xs">
                  暂无标签数据
                </div>
              )}
            </div>

            <section className="bg-card-dark/60 ios-blur rounded-[2.5rem] p-8 border border-white/10">
              <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6"></div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-lg font-semibold text-white">心境气象</h2>
                  <p className="text-xs text-slate-400">溯源近期的潜意识之旅</p>
                </div>
                {/* Simple stats summary if needed */}
              </div>

              <div className="flex items-center gap-6">
                <div className="w-32 h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={moodData}
                        innerRadius={45}
                        outerRadius={55}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {moodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="material-icons-round text-primary/50 text-2xl">flare</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  {moodData.map(mood => (
                    <div key={mood.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: mood.color }}></div>
                        <span className="text-xs font-medium text-slate-300">{mood.name || '未知'}</span>
                      </div>
                      <span className="text-xs font-bold text-white">{mood.value}%</span>
                    </div>
                  ))}
                  {moodData.length === 0 && <div className="text-xs text-slate-500">暂无心情数据</div>}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default TrackingScreen;
