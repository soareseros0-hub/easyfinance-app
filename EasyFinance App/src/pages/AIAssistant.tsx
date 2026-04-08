import React, { useState, useRef, useEffect } from 'react';
import { useMessages } from '../hooks/useData';
import { supabase } from '../lib/supabase';

const AIAssistant: React.FC = () => {
  const { messages, loading, refresh } = useMessages();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    setInput('');
    setIsTyping(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // 1. Save user message
    await supabase.from('assistant_messages').insert({
      user_id: user.id,
      role: 'user',
      content: text
    });
    refresh();

    // 2. Call Edge Function
    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: { prompt: text, userId: user.id }
      });

      if (error) throw error;

      // 3. Save Assistant message
      await supabase.from('assistant_messages').insert({
        user_id: user.id,
        role: 'assistant',
        content: data.content
      });
      refresh();
    } catch (err) {
      console.error('Erro na IA:', err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-160px)] md:h-[calc(100vh-140px)] p-4 md:p-8 font-inter">
      {/* Chat Header/Title */}
      <div className="mb-8 text-left w-full">
        <h1 className="text-3xl md:text-4xl font-black text-primary tracking-tight mb-2">IA EasyFinance</h1>
        <p className="text-on-surface-variant font-medium opacity-70">O seu mentor financeiro personalizado.</p>
      </div>

      {/* Chat Messages Container */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
        {messages.length === 0 && !loading && (
          <div className="flex gap-4 items-start max-w-[85%] animate-in fade-in duration-500">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container text-3xl font-bold">smart_toy</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-tr-3xl rounded-br-3xl rounded-bl-3xl shadow-sm border border-outline-variant/5">
              <p className="text-on-surface leading-relaxed font-medium">
                Olá! Eu sou a IA EasyFinance. Como posso ajudar com suas finanças hoje? Pergunte sobre sua saúde financeira ou como economizar mais.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-4 items-start max-w-[90%] animate-in fade-in slide-in-from-bottom-4 duration-500 ${msg.role === 'user' ? 'flex-row-reverse ml-auto' : ''}`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-surface-container-highest' : 'bg-secondary-container'}`}>
              <span className="material-symbols-outlined text-3xl font-bold">
                {msg.role === 'user' ? 'person' : 'smart_toy'}
              </span>
            </div>
            <div className={`p-6 rounded-3xl shadow-sm border border-outline-variant/5 ${msg.role === 'user' ? 'bg-primary text-on-primary rounded-tr-none' : 'bg-surface-container-lowest text-on-surface rounded-tl-none'}`}>
              <p className="leading-relaxed font-medium whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-4 items-start animate-pulse">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container text-3xl font-bold">smart_toy</span>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/5">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-on-surface/20 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-on-surface/20 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-on-surface/20 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Actions Chips */}
      <div className="mt-6 flex flex-wrap gap-3 pb-4">
        {[
          'Como está minha saúde financeira?',
          'O que você pode fazer por mim?',
          'Dicas para economizar'
        ].map((action, i) => (
          <button 
            key={i} 
            onClick={() => handleSend(action)}
            className="bg-surface-container-lowest hover:bg-surface-container-low text-primary px-5 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border border-outline-variant/10 shadow-sm"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(input); }} 
        className="mt-2 bg-surface-container-lowest rounded-2xl p-2 shadow-xl border border-outline-variant/10 flex items-center gap-2"
      >
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-bold placeholder:text-outline/40 placeholder:font-medium h-12 px-4" 
          placeholder="Pergunte qualquer coisa..." 
          type="text"
        />
        <button 
          type="submit"
          disabled={!input.trim() || isTyping}
          className="bg-primary text-on-primary h-12 px-6 rounded-xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary-container active:scale-95 transition-all text-xs disabled:opacity-50"
        >
          Enviar
          <span className="material-symbols-outlined text-sm font-bold">send</span>
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;
