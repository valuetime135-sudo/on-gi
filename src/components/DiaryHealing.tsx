import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Trash2, 
  Calendar, 
  Sparkles, 
  Smile, 
  Activity, 
  Award, 
  Clock, 
  PenTool, 
  ChevronRight, 
  AlertCircle 
} from "lucide-react";
import { DiaryEntry, MoodType, DiaryAnalysis } from "../types";

const MOODS: { type: MoodType; label: string; bg: string; text: string; emoji: string }[] = [
  { type: "peace", label: "고요함", bg: "bg-emerald-50 border-emerald-100 hover:bg-emerald-100", text: "text-emerald-700", emoji: "☘️" },
  { type: "stressed", label: "스트레스/민원", bg: "bg-rose-50 border-rose-100 hover:bg-rose-100", text: "text-rose-700", emoji: "⚡" },
  { type: "sad", label: "우울/외로움", bg: "bg-blue-50 border-blue-100 hover:bg-blue-100", text: "text-blue-700", emoji: "💧" },
  { type: "tired", label: "방전/소진", bg: "bg-amber-50 border-amber-100 hover:bg-amber-100", text: "text-amber-700", emoji: "🔋" },
  { type: "devoted", label: "교직에 대한 애착", bg: "bg-purple-50 border-purple-100 hover:bg-purple-100", text: "text-purple-700", emoji: "🌸" }
];

export default function DiaryHealing() {
  const [diaryList, setDiaryList] = useState<DiaryEntry[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedMood, setSelectedMood] = useState<MoodType>("peace");
  const [isLoading, setIsLoading] = useState(false);
  const [activeEntry, setActiveEntry] = useState<DiaryEntry | null>(null);

  // Load from server-side database on mount
  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const response = await fetch("/api/diaries");
        if (response.ok) {
          const list = await response.json();
          setDiaryList(list);
          if (list.length > 0) {
            setActiveEntry(list[0]);
          }
        }
      } catch (e) {
        console.error("Failed to fetch server-side diaries", e);
      }
    };
    fetchDiaries();
  }, []);

  const handleAnalyzeDiary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !title.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/diaries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, mood: selectedMood })
      });

      if (!response.ok) {
        throw new Error("마음 일기 저장 및 분석 서버와 교신하지 못했습니다.");
      }

      const newEntry: DiaryEntry = await response.json();

      setDiaryList((prev) => [newEntry, ...prev]);
      setActiveEntry(newEntry);
      
      // Clear inputs
      setTitle("");
      setContent("");
      setSelectedMood("peace");
    } catch (err: any) {
      alert("감정 일기 정밀 분석 및 서버 저장 도중 통신 장애가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEntry = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("이 따뜻한 위로의 일기 기록을 삭제하시겠습니까?")) {
      try {
        const response = await fetch(`/api/diaries/${id}`, {
          method: "DELETE"
        });
        if (response.ok) {
          const filtered = diaryList.filter(item => item.id !== id);
          setDiaryList(filtered);
          if (activeEntry?.id === id) {
            setActiveEntry(filtered.length > 0 ? filtered[0] : null);
          }
        } else {
          alert("일기 삭제에 실패했습니다.");
        }
      } catch (err) {
        console.error("Failed to delete diary", err);
        alert("통신 연결 장애로 삭제 처리에 실패했습니다.");
      }
    }
  };

  const currentMoodObj = MOODS.find(m => m.type === (activeEntry?.mood || "peace"));

  return (
    <div id="diary-healing-container" className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      {/* Diary history left-side - 4 cols */}
      <div className="xl:col-span-4 bg-white rounded-2xl border border-sage-100 p-5 glow-subtle space-y-4 h-[calc(100vh-140px)] flex flex-col">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-sage-600" />
            <h4 className="font-serif font-bold text-base text-sage-900">오늘의 마음 일기 목록</h4>
          </div>
          <span className="text-xs bg-sage-50 text-sage-700 px-2.5 py-1 rounded-full font-sans font-semibold">
            {diaryList.length}개의 고백
          </span>
        </div>

        {/* List scroll */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 no-scrollbar">
          {diaryList.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <p className="text-stone-300 text-3xl">📝</p>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                아직 기록된 마음 일기가 없어요.<br />오른쪽 작성기에서 오늘 하루 쌓인 마음의 묵은 감정을 쏟아내 피드백을 받아보세요.
              </p>
            </div>
          ) : (
            diaryList.map((entry) => {
              const itemMood = MOODS.find(m => m.type === entry.mood);
              const isActive = activeEntry?.id === entry.id;
              
              return (
                <div
                  key={entry.id}
                  onClick={() => setActiveEntry(entry)}
                  style={{ contentVisibility: 'auto' }}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all transition-all-smooth relative group ${
                    isActive 
                      ? "bg-sage-50/70 border-sage-500/40 shadow-sm" 
                      : "bg-stone-50/50 hover:bg-stone-50 border-stone-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-stone-400 font-sans">{entry.date}</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xs">{itemMood?.emoji}</span>
                      <button 
                        onClick={(e) => handleDeleteEntry(entry.id, e)}
                        className="text-stone-300 hover:text-rose-500 transition-colors p-1 rounded-md opacity-0 group-hover:opacity-100"
                        title="일기 기록 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h5 className="font-serif font-bold text-sm text-stone-800 line-clamp-1 mb-1">
                    {entry.title}
                  </h5>
                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                    {entry.content}
                  </p>
                  
                  {entry.analysis && (
                    <div className="mt-2.5 pt-2 border-t border-dashed border-sage-200/50 flex items-center justify-between">
                      <span className="text-[9px] font-sans font-semibold text-sage-600 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 shrink-0" />
                        감정 치유 분석 완료
                      </span>
                      <span className="text-[8px] text-stone-400 font-mono">
                        번아웃 {entry.analysis.emotions.stress}% | 소진 {entry.analysis.emotions.exhaustion}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Diary editor and analysis panel - 8 cols */}
      <div className="xl:col-span-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Editor Form Panel */}
          <div className="bg-white p-6 rounded-2xl border border-sage-100 glow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-sage-600">
                <PenTool className="w-5 h-5" />
                <h4 className="font-serif font-bold text-base text-sage-900">오늘 있었던 일 정직하게 기록하기</h4>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed font-sans">
                아무에게도 털어놓지 못하고 교무수첩 뒤편에 웅크리고만 심정들을 있는 그대로 이곳에 써주세요.
              </p>

              <form onSubmit={handleAnalyzeDiary} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1.5 font-sans">일기 제목</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="오늘 하루를 한 문장으로 대표한다면?"
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-sage-500 text-stone-800 font-serif font-semibold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1.5 font-sans">글의 온 지경 (일기 내용)</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="지치고 답답한 교직 일상, 반항하거나 지치게 한 학생 이야기, 학부모 민원을 받고 온 몸에 가시가 돋은 감정을 있는 그대로 풀어내 보세요..."
                    rows={5}
                    className="w-full text-sm p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-sage-500 text-stone-700 placeholder-stone-400 leading-relaxed font-serif"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-2 font-sans">현재 지배하는 마음 날씨</label>
                  <div className="flex flex-wrap gap-2">
                    {MOODS.map((mood) => (
                      <button
                        key={mood.type}
                        type="button"
                        onClick={() => setSelectedMood(mood.type)}
                        className={`px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all ${mood.bg} ${
                          selectedMood === mood.type
                            ? `ring-2 ring-offset-1 ring-sage-500/70 border-sage-500 text-sage-900 md:scale-105`
                            : "border-stone-200 text-stone-500"
                        }`}
                      >
                        <span className="mr-1">{mood.emoji}</span>
                        {mood.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!title.trim() || !content.trim() || isLoading}
                  className="w-full py-3.5 bg-sage-600 hover:bg-sage-700 disabled:bg-stone-200 text-white rounded-xl font-bold text-sm transition-all shadow-md hover:scale-[1.01] disabled:scale-100 flex items-center justify-center space-x-2 cursor-pointer mt-4"
                >
                  {isLoading ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>교실 안 쉼터에서 일기 정밀 분석서 작성 중...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>일기 등록 및 상냥한 마음 분석 받기</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Diary Analysis Dashboard View Panel */}
          <div className="bg-white p-6 rounded-2xl border border-sage-100 glow-subtle flex flex-col justify-between">
            {activeEntry ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div>
                    <span className="text-[10px] text-stone-400 font-sans">{activeEntry.date}</span>
                    <h4 className="font-serif font-bold text-base text-stone-900">{activeEntry.title}</h4>
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-sans font-medium flex items-center space-x-1 bg-stone-50 text-stone-700 border border-stone-100">
                    <span>{currentMoodObj?.emoji}</span>
                    <span>{currentMoodObj?.label}</span>
                  </div>
                </div>

                {/* Main feedback text */}
                <div className="text-stone-700 text-sm leading-relaxed p-4 bg-sage-50/40 rounded-xl border border-sage-100/50 max-h-56 overflow-y-auto no-scrollbar font-serif">
                  <p className="whitespace-pre-line">{activeEntry.content}</p>
                </div>

                {activeEntry.analysis ? (
                  <div className="space-y-4 pt-2">
                    <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100 flex items-start space-x-2.5">
                      <Award className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-sans font-bold text-amber-700 tracking-wider">오늘 마음에 새길 치유의 확언</span>
                        <p className="text-xs text-stone-800 leading-normal font-serif font-semibold italic mt-0.5">
                          "{activeEntry.analysis.affirmation}"
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 flex items-start space-x-2 text-stone-500">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="text-xs font-sans leading-normal">
                      이 일기는 네트워크 연결 전 혹은 일기 분석 기능 비활성 시점에 저장되어 AI 감정 치유 소견을 받지 못했습니다.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center text-stone-400 space-y-4">
                <div className="w-16 h-16 rounded-full bg-sage-50 flex items-center justify-center text-sage-400">
                  <Smile className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-stone-700">등록된 일기를 선택해 보세요.</h4>
                  <p className="text-xs font-sans text-stone-400 mt-1 max-w-[280px] mx-auto">
                    왼쪽의 목록에서 이전에 털어놓으셨던 속울음의 편지를 정성스레 터치하시면, 공감 보고서와 감정 비주얼 차트가 로드됩니다.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Core Emotion Chart Dashboard section at bottom */}
        {activeEntry && activeEntry.analysis && (
          <div className="bg-white p-6 rounded-2xl border border-sage-100 glow-subtle">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2 text-sage-600">
                <Activity className="w-5 h-5" />
                <h4 className="font-serif font-bold text-sm text-sage-900">감정 멜로디 분석표 (AI Emotion Chart)</h4>
              </div>
              <span className="text-xs text-stone-400 font-sans">일기 내포 언어에 대한 정밀 정성적 분석 데이터</span>
            </div>

            {/* Custom SVG/Tailwind-based pristine beautifully aligned bar gauges */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { label: "스트레스 / 번아웃", value: activeEntry.analysis.emotions.stress, color: "bg-red-500", rawColor: "#ef4444", bg: "bg-red-50" },
                { label: "고독 / 우울", value: activeEntry.analysis.emotions.sadness, color: "bg-blue-500", rawColor: "#3b82f6", bg: "bg-blue-50" },
                { label: "소명 / 제자 사랑", value: activeEntry.analysis.emotions.devotion, color: "bg-purple-500", rawColor: "#a855f7", bg: "bg-purple-50" },
                { label: "신념 고갈 / 피로", value: activeEntry.analysis.emotions.exhaustion, color: "bg-amber-500", rawColor: "#f59e0b", bg: "bg-amber-50" },
                { label: "내면의 평요", value: activeEntry.analysis.emotions.peace, color: "bg-emerald-500", rawColor: "#10b981", bg: "bg-emerald-50" }
              ].map((em) => (
                <div key={em.label} className={`p-4 rounded-xl border border-stone-100 ${em.bg} space-y-3 shadow-none hover:scale-105 transition-all transition-all-smooth`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold text-stone-700 font-sans">{em.label}</span>
                    <span className="text-sm font-black text-stone-900 font-mono">{em.value}%</span>
                  </div>
                  
                  {/* Styled minimalist horizontal meter gauge bar */}
                  <div className="w-full h-2 bg-stone-200/60 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${em.value}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${em.color} rounded-full`} 
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Long interpretation text */}
            <div className="mt-5 p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-[10px] font-sans font-black text-sage-600 tracking-wide block mb-1">공감샘의 전문 가운슬링 총평</span>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                {activeEntry.analysis.feedback}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
