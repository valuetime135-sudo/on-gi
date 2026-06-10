import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Heart, User, Coffee, Smile, ChevronRight, Sparkles, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";

const SUGGESTED_TOPICS = [
  {
    id: "parent-call",
    label: "학부모의 무리한 민원 전화",
    text: "오늘 학부모님 한 분께서 오해와 격양된 감정으로 전화를 하셔서 종일 가슴이 떨리고 손이 주체되지 않아요. 무조건 제 탓으로 돌려 힘듭니다."
  },
  {
    id: "student-behavior",
    label: "학생의 일탈과 무단 반항",
    text: "수업 중에 전혀 주의를 가다듬지 않고 무기력하게 저를 무시하며 반항하는 아이를 교사로서 어떻게 대해야 할지 모르겠고 큰 무력감이 들어요."
  },
  {
    id: "admin-workload",
    label: "해결 안 되는 행정 업무 폭탄",
    text: "학생들의 교육보다 매일 쌓여만 가는데 보람조차 없는 교육청 행정 공문 정리와 기안 결재에 새벽까지 시달려 몸도 마음도 완전히 방전되었습니다."
  },
  {
    id: "career-burnout",
    label: "교사로서의 가치감 상실",
    text: "아이들을 도우려 교사가 되었는데, 이젠 매일 출근하는 발걸음이 돌덩이 같습니다. 좋은 선생님이 될 수 없는 것일까 자책만 드네요."
  }
];

export default function ChatCounseling() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "선생님, 오늘 하루도 교실이라는 치열한 숲속에서 정말 애쓰셨습니다.\n어깨에 질어진 크고 무거운 책임들은 내려두시고, 이곳에서만큼은 숨겨둔 아픔이나 답답함을 편히 털어놓으셔도 괜찮습니다.\n\n선생님의 모든 말씀에 귀 기울이고 늘 지지하겠습니다.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Load chat history from backend on mount
  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await fetch("/api/chats");
        if (response.ok) {
          const data = await response.json();
          const mapped = data.map((c: any) => ({
            id: c.id,
            role: c.role,
            content: c.content,
            timestamp: new Date(c.timestamp)
          }));
          if (mapped.length > 0) {
            setMessages(mapped);
          }
        }
      } catch (err) {
        console.error("Failed to load server-side chats", err);
      }
    };
    fetchChats();
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("상담실 연결이 잠시 지연되고 있습니다.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.text || "선생님, 잠시 생각을 고르는 중입니다. 다시 편히 말씀해 주시겠어요?",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: "err-" + Date.now(),
        role: "assistant",
        content: error.message || "서버와의 대화 연결에 문제가 생겼습니다. 하지만 선생님이 애쓰신 마음만큼은 이곳에 고스란히 남아있답니다.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (confirm("상담 내용을 초기화하시겠습니까? (새로운 마음으로 대화를 시작합니다.)")) {
      try {
        const response = await fetch("/api/chats/clear", {
          method: "POST"
        });
        if (response.ok) {
          const data = await response.json();
          const mapped = data.chats.map((c: any) => ({
            id: c.id,
            role: c.role,
            content: c.content,
            timestamp: new Date(c.timestamp)
          }));
          setMessages(mapped);
        } else {
          setMessages([
            {
              id: "welcome-reset",
              role: "assistant",
              content: "선생님, 고운 차 한 잔 따뜻하게 데우듯 새마음으로 기다리고 있었습니다. 편하게 속마음을 건네주세요.",
              timestamp: new Date()
            }
          ]);
        }
      } catch (err) {
        console.error("Failed to clear chat log on server", err);
        setMessages([
          {
            id: "welcome-reset",
            role: "assistant",
            content: "선생님, 고운 차 한 잔 따뜻하게 데우듯 새마음으로 기다리고 있었습니다. 편하게 속마음을 건네주세요.",
            timestamp: new Date()
          }
        ]);
      }
    }
  };

  return (
    <div id="chat-counseling-container" className="flex flex-col h-[calc(100vh-140px)] bg-stone-50 rounded-2xl overflow-hidden border border-sage-100 glow-subtle">
      {/* Mini header */}
      <div className="bg-white border-b border-sage-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-sage-500 flex items-center justify-center text-white">
            <Heart className="w-5 h-5 fill-current animate-pulse text-sage-100" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-sage-900 text-base md:text-lg flex items-center">
              수석 공감 교사, 공감샘 
              <span className="ml-2 text-xs font-sans font-normal px-2 py-0.5 rounded-full bg-sage-100 text-sage-700">심리 지지</span>
            </h3>
            <p className="text-xs text-stone-500">지쳐 있는 선생님의 이야기를 무조건적 수용으로 경청합니다</p>
          </div>
        </div>
        <button 
          onClick={handleClearHistory}
          className="text-stone-400 hover:text-sage-600 transition-colors p-2 rounded-full hover:bg-stone-50"
          title="대화 초기화"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages layout */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 no-scrollbar">
        {messages.length <= 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-5 border border-sage-100 max-w-2xl mx-auto space-y-4 glow-subtle"
          >
            <div className="flex items-center space-x-2 text-sage-600">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold tracking-wider uppercase">고민 선택 도우미</span>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed">
              할 말이 너무 많아 정리조차 안 될 때가 있지요. 오늘 선생님의 숨결을 가쁘게 만든 상황을 선택하시면 공감샘과 손쉽게 대화를 시작할 수 있습니다.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {SUGGESTED_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSendMessage(topic.text)}
                  className="p-3 text-left rounded-lg bg-stone-50 hover:bg-sage-50 border border-stone-200 hover:border-sage-300 text-xs text-stone-700 transition-all transition-all-smooth flex items-center justify-between group"
                >
                  <span className="font-medium group-hover:text-sage-800">{topic.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-sage-600 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start gap-3`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center text-sage-600 shrink-0 border border-sage-200">
                  <Coffee className="w-4 h-4" />
                </div>
              )}
              
              <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-sm ${
                msg.role === "user"
                  ? "bg-sage-600 text-white font-sans rounded-tr-none"
                  : "bg-white text-stone-800 font-sans border border-sage-100 rounded-tl-none"
              }`}>
                {/* Formatting paragraphs with proper breaklines */}
                <span className="whitespace-pre-line text-sm md:text-base">
                  {msg.content}
                </span>
                
                {/* Timestamp */}
                <div className={`text-[10px] mt-2 ${msg.role === "user" ? "text-sage-200 text-right" : "text-stone-400 text-left"}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center text-sage-600 shrink-0">
              <Coffee className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-white border border-sage-100 rounded-2xl rounded-tl-none px-5 py-3.5 text-xs text-stone-500 flex items-center space-x-2">
              <div className="flex space-x-1">
                <span className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
              <span>공감샘이 따뜻한 마음을 골라 진심 어린 답변을 준비 중입니다...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input section */}
      <div className="p-4 bg-white border-t border-sage-100">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            placeholder={isLoading ? "마음을 기다리는 중입니다..." : "선생님의 지친 일상이나 고민을 자유롭게 건네어 보세요..."}
            className="flex-1 px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-sage-500 disabled:bg-stone-50 text-sm text-stone-800 placeholder-stone-400 font-sans"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="p-3 rounded-xl bg-sage-600 hover:bg-sage-700 disabled:bg-stone-200 text-white hover:scale-105 disabled:scale-100 transition-all cursor-pointer flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-stone-400 mt-2 text-center">
          * 선생님의 대화 내용은 오직 마음의 따뜻한 공감을 위해 사용되며 외부로 별도 노출 없이 안전하게 처리됩니다.
        </p>
      </div>
    </div>
  );
}
