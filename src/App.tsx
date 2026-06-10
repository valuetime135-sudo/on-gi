import { useState, useEffect } from "react";
import { 
  Heart, 
  MessageSquare, 
  Mail, 
  BookOpen, 
  Info, 
  AlertCircle, 
  Smile, 
  ExternalLink,
  Sunset
} from "lucide-react";
import ChatCounseling from "./components/ChatCounseling";
import ComfortCards from "./components/ComfortCards";
import DiaryHealing from "./components/DiaryHealing";

const TEACHER_QUOTES = [
  "선생님이라는 꽃길이 가끔 거친 가시밭이 되더라도, 당신이 흘린 한 방울의 사랑은 아이라는 싹을 키워내는 기적을 만듭니다.",
  "완벽한 교사가 되려 애쓰지 마세요. 이미 당신은 존재만으로도 충분히 소중하고 마음 깊은 선생님입니다.",
  "학부모의 칼바람 속에서도 묵묵히 미소를 지켜내신 오늘 하루, 당신의 마음을 우주에서 가장 뜨겁게 응원합니다.",
  "내일의 수업보다 오늘 밤 선생님의 푹 쉬는 숨결 한 줄과 차 한 모금이 훨씬 더 고귀하고 비쌉니다.",
  "자책감이 마음을 갉아먹을 때 기억해 주세요. 오늘의 어두움이 선생님이 걸어오신 찬란한 역사를 절대 가리지 못합니다."
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"chat" | "cards" | "diary">("chat");
  const [randomQuote, setRandomQuote] = useState("");
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    // Select a random quote
    const rand = TEACHER_QUOTES[Math.floor(Math.random() * TEACHER_QUOTES.length)];
    setRandomQuote(rand);

    // Verify system wellness check
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        setHasApiKey(data.hasApiKey);
      })
      .catch(() => {
        setHasApiKey(false);
      });
  }, []);

  return (
    <div id="main-app-container" className="min-h-screen bg-[#faf9f6] text-stone-800 font-sans antialiased flex flex-col justify-between">
      {/* Dynamic Warning for Missing API Key */}
      {hasApiKey === false && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 py-3 px-6 text-xs md:text-sm flex items-center justify-between font-sans">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>안내:</strong> 현재 GEMINI_API_KEY 연결이 준비 중입니다. API 키가 등록되면 AI 맞춤 위로 소견 및 하이테크 정밀 마음 공감을 완전하게 이용하실 수 있습니다. (설정 우측 상단 Secrets 탭)
            </span>
          </div>
          <a 
            href="https://ai.studio/build" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-800 hover:text-amber-950 underline font-bold flex items-center shrink-0 space-x-1"
          >
            <span>상세법</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Main Peaceful Navigation Header */}
      <header className="bg-white border-b border-sage-100 shadow-sm sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Brand Title */}
          <div className="flex items-center space-x-3.5 select-none">
            <div className="w-12 h-12 rounded-2xl bg-sage-500 flex items-center justify-center text-white glow-subtle">
              <Sunset className="w-6 h-6 text-sage-50 fill-current" />
            </div>
            <div>
              <h1 className="font-serif font-black text-lg md:text-xl text-sage-900 tracking-tight flex items-center">
                교사 위로 상담실
                <span className="ml-2 text-[10px] font-sans font-normal border border-sage-200 bg-sage-50 text-sage-700 px-2.5 py-0.5 rounded-full select-none">
                  선생님만을 위한 쉼표
                </span>
              </h1>
              <p className="text-[11px] text-stone-500 font-sans tracking-wide">
                온갖 격무와 불합리한 민원에 상처 입은 대한민국 선생님들을 위한 마음 치유 안식처
              </p>
            </div>
          </div>

          {/* Navigation controller buttons with soft aesthetics */}
          <nav className="flex items-center space-x-2 bg-stone-100/80 p-1.5 rounded-xl border border-stone-200/50">
            <button
              onClick={() => setActiveTab("chat")}
              className={`px-4 py-2.5 rounded-lg flex items-center space-x-2 text-xs md:text-sm font-bold tracking-tight transition-all transition-all-smooth cursor-pointer ${
                activeTab === "chat"
                  ? "bg-white text-sage-900 shadow-sm font-bold scale-[1.03]"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              <MessageSquare className="w-4 h-4 text-sage-500" />
              <span>공감샘 상담대화</span>
            </button>

            <button
              onClick={() => setActiveTab("cards")}
              className={`px-4 py-2.5 rounded-lg flex items-center space-x-2 text-xs md:text-sm font-bold tracking-tight transition-all transition-all-smooth cursor-pointer ${
                activeTab === "cards"
                  ? "bg-white text-sage-900 shadow-sm font-bold scale-[1.03]"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              <Mail className="w-4 h-4 text-sage-500" />
              <span>위로 우체통</span>
            </button>

            <button
              onClick={() => setActiveTab("diary")}
              className={`px-4 py-2.5 rounded-lg flex items-center space-x-2 text-xs md:text-sm font-bold tracking-tight transition-all transition-all-smooth cursor-pointer ${
                activeTab === "diary"
                  ? "bg-white text-sage-900 shadow-sm font-bold scale-[1.03]"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              <BookOpen className="w-4 h-4 text-sage-500" />
              <span>치유의 감정일기</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Inspirational Quote Banner of the Moment */}
      {randomQuote && (
        <div className="bg-sage-50/60 border-b border-sage-100 py-3.5 px-4 md:px-8 text-center">
          <div className="max-w-4xl mx-auto flex items-center justify-center space-x-3">
            <Heart className="w-4 h-4 text-sage-600 fill-current animate-pulse shrink-0" />
            <p className="text-xs md:text-sm font-serif italic text-sage-800/90 leading-relaxed font-semibold">
              "{randomQuote}"
            </p>
          </div>
        </div>
      )}

      {/* App Body Content Container Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {activeTab === "chat" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-sage-100 glow-subtle">
              <h2 className="font-serif font-black text-xl text-sage-950 mb-1 flex items-center">
                오늘 하루, 학교에서 마음고생 많으셨습니다. 🌿
              </h2>
              <p className="text-xs md:text-sm text-stone-600 font-sans leading-relaxed">
                공감샘은 교원 민원, 지친 교무실 정치 갈등, 상처 난 제자 지도 등 지친 마음을 다독이는 AI 수석 상담 교사입니다.<br />
                누구에게도 밉보이지 않고 본인만의 고유한 진심을 한 글자 한 글자 공평하게 털어놓아주세요.
              </p>
            </div>
            <ChatCounseling />
          </div>
        )}

        {activeTab === "cards" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-sage-100 glow-subtle">
              <h2 className="font-serif font-black text-xl text-sage-950 mb-1 flex items-center">
                선생님을 위한 소울 포스트카드 💌
              </h2>
              <p className="text-xs md:text-sm text-stone-600 font-sans leading-relaxed">
                오늘의 특정 고충(장난치는 아이, 학부모의 이기적 항의 등)을 적어주세요.<br />
                아픔의 깊이에 딱 맞춰 상처를 보듬고 자책감을 완전히 거두어 주는 힐링 레터와 3대 수칙 처방전 카드를 즉석 인쇄해 드립니다.
              </p>
            </div>
            <ComfortCards />
          </div>
        )}

        {activeTab === "diary" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-sage-100 glow-subtle">
              <h2 className="font-serif font-black text-xl text-sage-950 mb-1 flex items-center">
                감정의 파동 치유 일기장 📝
              </h2>
              <p className="text-xs md:text-sm text-stone-600 font-sans leading-relaxed">
                비밀 일기를 작성하면, 인공지능이 일기 속의 스트레스 지수, 고독감, 방전율을 면밀히 분석하여 <br />
                선생님의 지친 영혼이 스스로 자존할 힘을 찾도록 돕는 아름다운 그래프 분석과 상냥한 치유 소견 총평을 대접합니다.
              </p>
            </div>
            <DiaryHealing />
          </div>
        )}
      </main>

      {/* Elegant Supportive Footer */}
      <footer className="bg-white border-t border-sage-100 py-6 text-center select-none">
        <div className="max-w-7xl mx-auto px-4 text-stone-500 text-xs font-sans space-y-1">
          <p className="font-serif font-bold text-sage-700">“한 아이를 키우려면 한 마을의 온기가 필요하지만, 그 온기를 만드는 것은 선생님의 작은 숨결이었습니다.”</p>
          <p className="opacity-80">© 2026 교사 위로 상담소. 선생님들을 위한 고요한 치유 공간.</p>
        </div>
      </footer>
    </div>
  );
}
