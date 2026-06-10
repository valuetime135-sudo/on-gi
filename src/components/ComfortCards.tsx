import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Activity, Mail, Sparkles, BookOpen, Quote, RefreshCw } from "lucide-react";
import { ComfortCardResponse } from "../types";

const OFFLINE_CARDS: ComfortCardResponse[] = [
  {
    title: "오늘 하루, 흔들렸더라도 당신은 여전히 아름다운 나무입니다.",
    letter: "선생님, 오늘 여러 풍파와 혼란스러움 속에서 균형을 잡느라 얼마나 진땀을 흘리셨나요.\n교실을 가득 메운 시선들과 매일같이 날아드는 날카로운 요구들에 마음 한구석이 짓물렀을지 모르겠습니다.\n\n하지만 기억하세요. 오늘 하루 완벽하지 못했거나 작은 흔들림이 있었다 해도 괜찮습니다. 그 숱한 바람은 땅 밑의 뿌리를 더 견고하게 하고, 선생님이라는 거대한 숲을 죽이지 못합니다. 이미 선생님은 한 아이에게, 세상을 밝혀주는 소중한 등불이자 이정표랍니다. 오늘은 애써 노력했던 모든 짐을 잠시 내려두고 따스한 차 한 잔으로 선생님 자신만을 포근하게 안아 주기를 바랍니다.",
    remedies: [
      {
        title: "교장실-교실 밖 3분 하늘 걷기",
        description: "잠시 실내화 소리를 가다듬고 창가로 다가가 30초간 하늘의 묵묵한 풍경을 눈에 담으며 크게 세 번 심호흡을 합니다."
      },
      {
        title: "스스로를 안아주는 포옹",
        description: "두 팔을 가슴 위로 둥글게 얹어 양 어깨를 지그시 잡고 '오늘도 수고했다, 버텨내 주어 고맙다'고 본인 이름을 나직하게 불러보세요."
      },
      {
        title: "퇴근 후 메신저 알림 완전 차단",
        description: "퇴근 후 6시부터는 학생/학부모 알림을 완전히 무음 처리하거나 프로필에 공무 시간 이외 대응 지침을 명기하여 마음의 가림막을 칩니다."
      }
    ]
  },
  {
    title: "가시 돋친 어린 마음조차 선생님의 잘못이 절대 아닙니다.",
    letter: "때로는 우리가 가장 사랑을 쏟고자 했던 대상에게서 날카로운 가시에 찔리기도 합니다. 아이들의 서툰 반항이나 반발, 그리고 학부모의 이기적이고 독한 속울음 섞인 민원들이 모두 날 선 가시가 되어 선생님의 빈 마음을 짓누르진 않았나요.\n\n분명히 말씀드릴 수 있습니다. 그것은 온전히 그들의 미숙함과 웅크린 상처에서 흘러나온 것일 뿐, 절대 선생님이 부족하거나 교사로서 자질이 없어서 발생한 일이 아닙니다. 타인의 불쾌함과 분노를 내 안으로 고스란히 들여놓아 자책하지 마세요. 오늘 일어난 일은 교문 앞에 내려두고, 온전히 선생님 본연의 고요와 평온만을 품은 채 집으로 돌아가시기를 바랄게요.",
    remedies: [
      {
        title: "상상 속 '유리 방패' 세우기",
        description: "상처를 주는 학부모나 아이의 언어 주위에 고도로 차단율이 높은 단단한 투명 유리 투구와 보이지 않는 안전 방패를 구상해 마음으로 침범당하기 전에 튕겨냅니다."
      },
      {
        title: "따뜻한 손목 샤워",
        description: "찬물보단 미온수에 손목 안쪽 맥박이 뛰는 연한 살결 부위를 1분간 담가 혈액순환을 자극하고 부교감 신경을 활성화합니다."
      },
      {
        title: "위치 분리 일기 작성",
        description: "한 장의 종이에 오늘 있었던 가시 돋친 상황을 쓴 뒤, 이를 사정없이 구겨서 쓰레기통에 투척하는 감정 배출 의식을 수행합니다."
      }
    ]
  },
  {
    title: "아무것도 하지 않고 푹 쉴 수 있는 자유가 필요합니다.",
    letter: "선생님이라는 직무는 온종일 타인의 마음을 읽고 에너지를 가득 불어넣어주는 일의 연속입니다.\n그러다 보니 나도 모르는 사이에 내 안의 주전자가 바싹 메말랐고, 결국 보습 한 방울 남지 않은 메마른 가뭄을 겪게 되는 것입니다.\n\n오늘 밤에는 내일의 수업 준비도, 행정 공문 처리의 무거운 숙제도, 누군가의 장래를 성실히 책임져야 한다는 공적인 책임감도 모두 기꺼이 던져두세요. 아무것도 생산적인 결실을 내지 않고, 아무 말도 하지 않은 채 그대로 고요하게 이불속에 파묻혀 숨을 고를 수 있는 원초적이고 완전한 무위(無爲)의 편안함을 선생님 자신에게 성실히 선물해 주세요.",
    remedies: [
      {
         title: "인위적인 침묵 시간",
         description: "소리 나는 텔레비전, 번쩍이는 유튜브 영상 대신 잔잔한 음악조차 가미하지 않은 채 15분간 가슴속을 완벽한 여백으로 채웁니다."
      },
      {
         title: "온천수 족욕 힐링",
         description: "발목 높이의 대야에 뜨거운 물을 가득 받아 안개 같은 증기와 열을 느끼며 15분간 피로를 아래로 천천히 끓여 덜어내봅니다."
      },
      {
         title: "향기로운 차 한 대접",
         description: "카페인이 없는 루이보스나 라벤더 티백을 우려내어 향을 한 모금 가득 기도를 통해 뇌로 직행하며 호흡을 가다듬습니다."
      }
    ]
  }
];

export default function ComfortCards() {
  const [situation, setSituation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState<ComfortCardResponse>(OFFLINE_CARDS[0]);
  const [isGenerated, setIsGenerated] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const handleGenerateCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation })
      });

      if (!response.ok) {
        throw new Error("위로 카드 제작 서버가 가득 찼습니다.");
      }

      const data = await response.json();
      if (data.title && data.letter) {
        setActiveCard(data);
        setIsGenerated(true);
        setSituation("");
      } else {
        throw new Error("응답 결과가 불완전합니다.");
      }
    } catch (err) {
      alert("AI 위로 편지 생성에 실패했습니다. 준비된 기본 힐링 편지들을 읽으시며 마음에 더 깊은 쉼을 불어넣어보세요!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextOfflineCard = () => {
    const nextIdx = (cardIndex + 1) % OFFLINE_CARDS.length;
    setCardIndex(nextIdx);
    setActiveCard(OFFLINE_CARDS[nextIdx]);
    setIsGenerated(false);
  };

  return (
    <div id="comfort-cards-container" className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      {/* Input panel left side */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-sage-100 glow-subtle space-y-4">
          <div className="flex items-center space-x-2 text-sage-600">
            <Sparkles className="w-5 h-5" />
            <h4 className="font-serif font-bold text-base text-sage-900">맞춤형 마음 위로 우체통</h4>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            오늘 교직 일상 중 선생님의 명치를 기운 없게 가뒀던 걱정스러운 에피소드를 적어주시면, AI 상담사가 오직 선생님만을 위한 세상에 단 하나뿐인 지지 서신과 꿀팁을 우편함에 넣어드립니다.
          </p>

          <form onSubmit={handleGenerateCard} className="space-y-4 pt-2">
            <textarea
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="예시: 오늘 아침 일찍 특정 학부모님이 아이 상처 문제로 전화해서 저를 무능한 교사로 아랫사람 다루듯 몰아세우셔서 손이 떨려 학급 지도가 너무 힘들었습니다..."
              rows={4}
              maxLength={400}
              className="w-full text-sm p-4 rounded-xl border border-stone-200 focus:outline-none focus:border-sage-500 text-stone-700 placeholder-stone-400 leading-relaxed font-sans"
              required
            />
            <div className="text-right text-[10px] text-stone-400">
              {situation.length}/400자
            </div>

            <button
              type="submit"
              disabled={!situation.trim() || isLoading}
              className="w-full py-3 bg-sage-600 hover:bg-sage-700 disabled:bg-stone-200 text-white rounded-xl font-bold text-sm transition-all shadow-sm hover:scale-[1.02] disabled:scale-100 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>선생님의 사연을 읽고 펜을 드는 중...</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>나만을 위한 힐링 편지 받기</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Info panel */}
        <div className="bg-stone-100 rounded-xl p-5 border border-stone-200">
          <div className="flex items-center space-x-2 text-stone-700 mb-2 font-serif font-bold text-sm">
            <BookOpen className="w-4 h-4" />
            <span>선생님, 이 사실을 꼭 품으세요.</span>
          </div>
          <ul className="text-xs text-stone-600 space-y-2 list-disc pl-4 font-sans leading-relaxed">
            <li>교사라는 직업의 한계는 제도적 한계에서 기인합니다. 절대 본인이 무능해서가 절대 아니에요.</li>
            <li>우리는 사랑의 만능 치료사가 아닙니다. 미지근한 거리를 두는 법도 교사의 커다란 실력입니다.</li>
            <li>자책하는 밤이 찾아올 때는 이 카드들을 소리 내어 읽으며, 내가 내 삶의 다정한 동행임을 연습하세요.</li>
          </ul>
        </div>
      </div>

      {/* Comfort Postcard Layout right side */}
      <div className="lg:col-span-3 space-y-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCard.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-amber-50/70 rounded-2xl p-6 md:p-8 border border-amber-100/60 shadow-lg relative glow-card"
          >
            {/* Stamp decoration */}
            <div className="absolute top-6 right-6 w-14 h-18 border-2 border-dashed border-sage-500/30 rounded p-1 flex flex-col items-center justify-center bg-white/50 pointer-events-none">
              <Heart className="w-5 h-5 text-sage-500/40 fill-current animate-pulse" />
              <span className="text-[7px] text-sage-500/30 uppercase tracking-widest mt-1">Ssem</span>
              <span className="text-[7px] text-sage-500/30">Comfort</span>
            </div>

            {/* Letter Head */}
            <div className="flex items-start mb-6">
              <Quote className="w-8 h-8 text-sage-600/20 rotate-180 shrink-0" />
              <h2 className="font-serif font-bold text-lg md:text-xl text-sage-900 ml-2 mt-1 leading-snug">
                {activeCard.title}
              </h2>
            </div>

            {/* Personal custom envelope icon indicators */}
            {isGenerated ? (
              <div className="mb-4 inline-flex items-center space-x-1.5 px-3 py-1 bg-sage-100 text-sage-700 rounded-full text-xs font-sans font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>선생님의 실시간 사연에 마음을 실은 서신</span>
              </div>
            ) : (
              <div className="mb-4 inline-flex items-center space-x-1.5 px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-sans font-medium">
                <BookOpen className="w-3.5 h-3.5" />
                <span>선생님들을 위한 사려 깊은 대중 서신</span>
              </div>
            )}

            {/* Letter Body */}
            <div className="text-stone-800 text-sm md:text-base leading-relaxed font-serif whitespace-pre-line border-b border-sage-100/60 pb-6 mb-6">
              {activeCard.letter}
            </div>

            {/* 3 remedies */}
            <div>
              <div className="flex items-center space-x-2 mb-4 text-sage-700">
                <Activity className="w-4 h-4 text-sage-600" />
                <h5 className="font-serif font-bold text-sm">마음을 보살피는 3가지 행동 강령</h5>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeCard.remedies?.map((remedy, i) => (
                  <div key={i} className="p-4 bg-white/80 rounded-xl border border-sage-100/50 hover:bg-white transition-all transition-all-smooth space-y-1.5 shadow-sm">
                    <span className="text-[10px] font-bold text-sage-600 uppercase tracking-wider">처방 {i+1}</span>
                    <h6 className="font-sans font-bold text-xs text-stone-800">{remedy.title}</h6>
                    <p className="text-[11px] text-stone-500 leading-normal font-sans">{remedy.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Button below card */}
            <div className="mt-8 flex justify-between items-center bg-white/40 p-4 rounded-xl border border-sage-100/30">
              <span className="text-[11px] text-stone-400 font-sans">
                위로의 편지는 늘 지친 마음의 든든한 등대가 됩니다.
              </span>
              <button
                type="button"
                onClick={handleNextOfflineCard}
                className="px-4 py-2 bg-white/80 hover:bg-sage-600 text-sage-600 hover:text-white rounded-lg border border-sage-200 font-sans font-bold text-xs transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>다른 위로 편지 감상하기</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
