import { useState, useRef, useEffect, useCallback } from 'react';
import { Brain, Send, X, Sparkles, Trash2, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { supabase } from '../../lib/supabase';
import { trackFeatureUse } from '../../utils/analytics';
import type { ChatMessage } from '../../types';

const SUGGESTIONS = [
  'Explain the voting process like I\'m 18',
  'What is NOTA and how does it work?',
  'How do I register to vote?',
  'Are EVMs secure?',
  'What documents do I need to vote?',
  'What is the Model Code of Conduct?',
];

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! I\'m your AI civic assistant powered by Gemini. Ask me anything about Indian elections, voting, or democracy. I\'m here to help you become an informed voter.' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const { isDark } = useTheme();

  useEffect(() => {
    if (user) loadChatHistory();
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingText]);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  const loadChatHistory = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('chat_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(20);
    if (data && data.length > 0) {
      setMessages([
        { role: 'assistant', content: 'Welcome back! I\'m your AI civic assistant. How can I help you today?' },
        ...data.map((d) => ({ role: d.role as 'user' | 'assistant', content: d.content })),
      ]);
    }
  };

  const typeResponse = useCallback((text: string) => {
    setIsTyping(true);
    setTypingText('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setTypingText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setTypingText('');
        setMessages((prev) => [...prev, { role: 'assistant', content: text }]);
      }
    }, 15);
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    trackFeatureUse('ai-chat');

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (session?.access_token) headers['Authorization'] = `Bearer ${session.access_token}`;

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/civic-ai`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            message: text.trim(),
            history: messages.filter((m) => m.role).slice(-10),
          }),
        }
      );

      const data = await response.json();
      const reply = data.reply || data.error || 'I\'m having trouble responding. Please try again.';

      typeResponse(reply);

      if (user) {
        await supabase.from('chat_history').insert([
          { user_id: user.id, role: 'user', content: text.trim() },
          { user_id: user.id, role: 'assistant', content: reply },
        ]);
      }
    } catch {
      typeResponse('I\'m having trouble connecting right now. Please try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, messages, user, typeResponse]);

  const clearHistory = useCallback(async () => {
    if (user) await supabase.from('chat_history').delete().eq('user_id', user.id);
    setMessages([{ role: 'assistant', content: 'Chat cleared! How can I help you today?' }]);
    trackFeatureUse('ai-clear');
  }, [user]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-tricolor-saffron to-tricolor-green text-white shadow-lg shadow-tricolor-saffron/30 flex items-center justify-center transition-all hover:scale-105 hover:shadow-xl hover:shadow-tricolor-saffron/40 ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Open AI civic assistant"
      >
        <Brain className="w-6 h-6" />
      </button>

      <div
        className={`fixed bottom-0 right-0 sm:bottom-6 sm:right-6 z-50 sm:w-[400px] w-full sm:h-[600px] h-full sm:max-h-[80vh] glass-panel flex flex-col transition-all duration-300 ${
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-label="AI Civic Assistant"
        aria-modal="true"
      >
        <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-white/5' : 'border-black/5'}`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-tricolor-saffron to-tricolor-green flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>AI Civic Assistant</h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Powered by Gemini</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={clearHistory}
              className={`p-2 rounded-lg transition-all ${isDark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'}`}
              aria-label="Clear chat history"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className={`p-2 rounded-lg transition-all ${isDark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'}`}
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4" id="ai-chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? isDark
                    ? 'bg-tricolor-saffron/20 text-white rounded-br-md'
                    : 'bg-tricolor-saffron/15 text-slate-900 rounded-br-md'
                  : isDark
                    ? 'bg-white/5 text-slate-300 rounded-bl-md'
                    : 'bg-black/3 text-slate-700 rounded-bl-md'
              }`}>
                {msg.content.split('\n').map((line, j) => (
                  <span key={j}>
                    {line.startsWith('- ') ? <span className="block pl-2">{line}</span> : line}
                    {j < msg.content.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {isTyping && typingText && (
            <div className="flex justify-start">
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl rounded-bl-md text-sm leading-relaxed ${
                isDark ? 'bg-white/5 text-slate-300' : 'bg-black/3 text-slate-700'
              }`}>
                {typingText}
                <span className="inline-block w-1.5 h-4 bg-tricolor-saffron ml-0.5 animate-pulse" />
              </div>
            </div>
          )}

          {isLoading && !isTyping && (
            <div className="flex justify-start">
              <div className={`px-4 py-3 rounded-2xl rounded-bl-md text-sm flex items-center gap-2 ${
                isDark ? 'bg-white/5 text-slate-400' : 'bg-black/3 text-slate-500'
              }`}>
                <Loader2 className="w-4 h-4 animate-spin" />
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <p className={`text-xs mb-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Try asking:</p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                    isDark
                      ? 'glass-light text-slate-300 hover:text-white hover:bg-white/10'
                      : 'bg-white/50 text-slate-600 hover:text-slate-900 hover:bg-white/70 border border-black/5'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={`p-4 border-t ${isDark ? 'border-white/5' : 'border-black/5'}`}>
          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about elections, voting..."
              className={`flex-1 border rounded-xl px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-tricolor-saffron/50 focus:ring-1 focus:ring-tricolor-saffron/20 transition-all ${
                isDark
                  ? 'bg-white/5 border-white/10 text-white'
                  : 'bg-white/70 border-black/8 text-slate-900'
              }`}
              disabled={isLoading}
              aria-label="Type your question"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-gradient-to-r from-tricolor-saffron to-tricolor-green text-white disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-all"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
