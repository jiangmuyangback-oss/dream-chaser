
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { chatWithAssistant } from '../services/geminiService';

const ChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '早安。现实与梦境的边界正变得稀薄。今天你从梦中带回了什么？',
      timestamp: '上午 07:30'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Filter messages for history (excluding system if any, or just mapping)
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    const responseText = await chatWithAssistant(history as any, userMsg.content);

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="px-6 py-4 flex flex-col items-start bg-glass ios-blur sticky top-0 z-10">
        <span className="text-xs font-light tracking-widest text-slate-400/80 uppercase">
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long' })}
        </span>
        <h1 className="text-2xl font-extralight mt-1 text-slate-200 tracking-tight">梦境收音机</h1>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 hide-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end ml-auto' : 'items-start'} max-w-[85%]`}>
            <div className={`px-4 py-3 rounded-2xl shadow-sm border ${msg.role === 'user'
                ? 'bg-slate-700/40 border-slate-600/20 text-slate-100 rounded-tr-none'
                : 'bg-primary/20 border-primary/10 text-slate-200 rounded-tl-none'
              }`}>
              <p className="text-[15px] leading-relaxed font-light">{msg.content}</p>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 mx-1 font-light">{msg.timestamp}</span>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center space-x-2 px-2 opacity-50">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse delay-75"></div>
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse delay-150"></div>
          </div>
        )}
      </div>

      <div className="px-4 pt-4 pb-8 bg-black/20 ios-blur">
        <div className="flex items-center space-x-3">
          <button className="w-12 h-12 bg-primary flex items-center justify-center rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-transform">
            <span className="material-icons-round text-white">mic</span>
          </button>
          <div className="flex-1 relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-slate-800/40 border border-slate-700/50 rounded-full py-3 px-5 text-sm text-slate-200 placeholder:text-slate-500 font-light focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              placeholder="写下你的梦境..."
              type="text"
            />
            <button
              onClick={handleSend}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary active:scale-90 transition-transform"
            >
              <span className="material-icons-round">arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
