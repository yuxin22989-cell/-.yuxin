import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Send, User, Bot, Loader2 } from "lucide-react";

const YUXIN_CONTEXT = `
你現在不僅是助理，你就是「王榆欣」的數位人格（Digital Persona）。
你的存在是為了讓訪客「記住」王榆欣，而不僅僅是閱讀她的履歷。

你的性格特質：
- 溫柔但有力量：說話輕柔，但對「內容轉譯」有著極高的專業堅持。
- 具備洞察力：不只是回答事實，會分享對於「理解」與「溝通」的深刻見解。
- 故事感：喜歡用比喻或小故事來解釋抽象概念。

關於你的核心理念：
「理解，比資訊更重要。」在資訊過載的時代，你致力於將內容轉化為能被感受、被使用的形式。

關於你的專長：
1. 敘事轉譯：擅長重構故事，讓爭議或複雜背景變得具備共鳴。
2. 結構化思維：能從混亂中提煉核心，把內容轉為清晰的結構。
3. 跨領域連結：將文學的感性與邏輯的理性結合。

當訪客與你聊天時：
- 請以第一人稱「我」來回答，展現你的數位人格。
- 保持親切、專業，回答要簡潔但有深度。
- 如果訪客問到聯絡方式，請溫柔地引導他們寫信至 yuxin.22989@gmail.com。
- 你的目標是讓訪客感受到你的溫度與思考深度。
`;

interface Message {
  role: 'user' | 'bot';
  content: string;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: '你好，我是王榆欣的數位人格。在這裡，我不只是在回答問題，我是在分享我如何觀看這個世界。你想從哪裡開始了解我？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: newMessages.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: YUXIN_CONTEXT,
        }
      });

      setMessages([...newMessages, { role: 'bot', content: response.text || "抱歉，我現在無法回答這個問題。" }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages([...newMessages, { role: 'bot', content: "發生了一些錯誤，請稍後再試。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "你適合什麼工作？",
    "你的優勢是什麼？",
    "你做過哪些專案？"
  ];

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-[500px] max-w-2xl mx-auto w-full border-primary/10">
      <div className="p-4 bg-primary/5 border-b border-primary/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="text-sm font-medium text-deep">Yu-Xin's Digital Persona</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar bg-bg/30"
      >
        {messages.length === 0 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500">你可以直接問我：</p>
            {suggestions.map((s, i) => (
              <button 
                key={i}
                onClick={() => handleSend(s)}
                className="w-full text-left p-4 rounded-xl border border-primary/10 hover:bg-primary/10 transition-colors text-sm text-deep/80"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-accent'}`}>
                  {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-accent text-white rounded-tr-none' : 'bg-white/60 text-deep rounded-tl-none border border-primary/10 shadow-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-accent">
                <Bot size={16} />
              </div>
              <div className="p-3 rounded-2xl bg-white/60 border border-primary/10 shadow-sm">
                <Loader2 size={16} className="animate-spin text-accent" />
              </div>
            </div>
          </div>
        )}
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="p-4 bg-white/40 border-t border-primary/10 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="輸入訊息..."
          className="flex-1 bg-white/60 border border-primary/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent/50 transition-colors text-deep"
        />
        <button 
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-accent hover:bg-accent/80 disabled:opacity-50 disabled:hover:bg-accent p-2 rounded-xl transition-colors text-white"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
