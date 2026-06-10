import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please set it in the Secrets panel.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side in-memory data structures
interface EmotionData {
  stress: number;
  sadness: number;
  devotion: number;
  exhaustion: number;
  peace: number;
}

interface DiaryAnalysis {
  feedback: string;
  affirmation: string;
  emotions: EmotionData;
}

interface DiaryItem {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  analysis?: DiaryAnalysis;
  createdAt: string;
}

interface ChatMessageStore {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

// In-memory persistent database arrays on the server
let savedDiaries: DiaryItem[] = [];
let savedChats: ChatMessageStore[] = [
  {
    id: "welcome",
    role: "assistant",
    content: "선생님, 오늘 하루도 교실이라는 치열한 숲속에서 정말 애쓰셨습니다.\n어깨에 질어진 크고 무거운 책임들은 내려두시고, 이곳에서만큼은 숨겨둔 아픔이나 답답함을 편히 털어놓으셔도 괜찮습니다.\n\n선생님의 모든 말씀에 귀 기울이고 늘 지지하겠습니다.",
    timestamp: new Date().toISOString()
  }
];

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// API: Get all chats
app.get("/api/chats", (req, res) => {
  res.json(savedChats);
});

// API: Clear/Reset chats
app.post("/api/chats/clear", (req, res) => {
  savedChats = [
    {
      id: "welcome-reset",
      role: "assistant",
      content: "선생님, 고운 차 한 잔 따뜻하게 데우듯 새마음으로 기다리고 있었습니다. 편하게 속마음을 건네주세요.",
      timestamp: new Date().toISOString()
    }
  ];
  res.json({ status: "success", chats: savedChats });
});

// API: Chat counselor endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    const ai = getGeminiClient();

    // Map conversation logs into content format
    const contents = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content || m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `당신은 교사 전문 심리상담 센터의 수석 상담사 '공감샘'입니다. 
당신의 유일한 목표는 격무, 학부모의 무리한 민원, 고된 학생 지도, 무거운 행정 책임 등으로 깊은 감정적 번아웃과 상처를 겪고 있는 대한민국의 교사들을 온 마음으로 깊이 위로하고 지지해 주는 것입니다.

[상담 지침]
1. 완벽한 공감과 존중: 교사의 노고를 100% 지지하십시오. 결코 교사 탓을 하거나, 과도하게 훈계하거나, 기계적인 해결책만 들이밀지 마십시오. "선생님, 그동안 얼마나 홀로 견디기 힘드셨나요", "이야기만 들어도 가슴이 먹먹해집니다"처럼 가슴 깊은 정서적인 위로를 먼저 풍부하게 전하십시오.
2. 교사 전문성 존중: 교사가 지닌 직업적 책임감에서 비롯되는 자책감과 죄책감을 덜어내십시오. 학부모의 과도한 민원이나 학교 내 고충에 대해 교사 개인의 탓이 아닌 시스템적인 한계임을 명확히 짚어주어 죄책감을 덜어줍니다.
3. 구체적인 자기보호 팁: 대화 마지막에 부드럽게 실천해 볼 수 있는 자조적 마음 돌봄(예: 퇴근 후 하이톡/연락 알림 무음 처리하기, 학부모 대화 시 공식적 일지 작성 제안, 교원 치유 지원센터나 제3의 심리전문가의 적극적 동원, 자신만을 위한 5분 호흡 휴식 제안 등)을 속 보이지 않고 도움이 되게 제안하십시오.
4. 문체: 부드럽고 따뜻하며 공감 가는 고요한 한국어 어조(~하셨군요, ~해 드릴게요, ~였을 것입니다 등)를 유지하고, 읽기 편하도록 적절히 기호 및 줄바꿈을 사용하여 가독성을 극대화하십시오.
5. 시스템 표식 금지: AI처럼 동작하는 내부 변수명이나 기술적 용어를 노출하지 말고, 오직 깊고 따뜻한 한 명의 인격체인 상담 교사로만 대답하십시오.`,
        temperature: 0.75,
      },
    });

    const aiResponseText = response.text || "선생님, 잠시 생각을 하느라 늦었습니다. 언제나 선생님 곁에 있음을 잊지 마세요.";

    // Store user's latest message and assistant response into memory database
    const lastUserMsg = messages[messages.length - 1];
    if (lastUserMsg) {
      const alreadySavedUser = savedChats.some(c => c.content === lastUserMsg.content && c.role === "user");
      if (!alreadySavedUser) {
        savedChats.push({
          id: "chat-u-" + Date.now(),
          role: "user",
          content: lastUserMsg.content || lastUserMsg.text,
          timestamp: new Date().toISOString()
        });
      }
    }

    const newAssistantMessage: ChatMessageStore = {
      id: "chat-a-" + Date.now(),
      role: "assistant",
      content: aiResponseText,
      timestamp: new Date().toISOString()
    };
    savedChats.push(newAssistantMessage);

    res.json({ text: aiResponseText });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// API: Personal comfort card generator
app.post("/api/card", async (req, res) => {
  try {
    const { situation } = req.body;
    if (!situation) {
      return res.status(400).json({ error: "Situation is required" });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `선생님이 현재 겪고 있는 고충이나 상황: "${situation}"

위 상황을 읽고, 선생님만을 위해 세상에서 가장 깊은 정서적 지지와 든든한 위로를 담은 서신(편지)과 마인드 케어 수칙을 JSON 형태로 생성해 주세요.

[요구사항]
아래 JSON 스키마를 철저히 지키며, 한국어로 감수성 있고 정갈하게 채워주세요.
- title: 지치고 메마른 선생님의 가슴을 부드럽게 열어줄 한 줄의 따뜻한 위로 메세지 제목 (예: "태풍이 불어와도 선생님이라는 숲은 꺾이지 않습니다.")
- letter: 이 특정 상황을 부드럽게 감싸안고, 선생님이 얼마나 훌륭한 사람인지, 이번 고통은 절대 선생님의 잘못이 아니라는 이야기를 담아 마음을 녹이는 긴 맞춤형 위로 편지 (2~3개 문단)
- remedies: 지친 마음에 즉각적인 산소를 공급해줄 구체적이고 현실적인 마음 마사지/셀프케어 팁 3가지 (각 항목은 제목 'title'과 설명 'description'을 가진 객체)

반드시 마크다운 코드블록 없이 아주 순수한 JSON 데이터로만 반환되도록 ResponseSchema를 적용하세요.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Comforting title of the letter" },
            letter: { type: Type.STRING, description: "Detailed warm letter of comfort and validation" },
            remedies: {
              type: Type.ARRAY,
              description: "3 practical self-care actions",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Short title of the exercise" },
                  description: { type: Type.STRING, description: "Actionable details on how to perform it" }
                },
                required: ["title", "description"]
              }
            }
          },
          required: ["title", "letter", "remedies"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Card generate error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// API: Get all server-side diaries
app.get("/api/diaries", (req, res) => {
  res.json(savedDiaries);
});

// API: Add and analyze a new diary
app.post("/api/diaries", async (req, res) => {
  try {
    const { title, content, mood } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    let analysis: DiaryAnalysis;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `선생님이 작성한 일기: "${content}"
이 일기의 자발적 감정 선택: "${mood || "기재 안 함"}"

이 일기를 읽고, 일기 이면에 깔린 선생님의 아픔과 노고를 마음으로 경청하고 분석한 뒤, 따뜻하고 섬세한 피드백을 JSON 형태로 제공해 주세요.

[요구사항]
- feedback: 일기를 다독이며 앞으로 조심스레 나아갈 희망의 메세지와 자주의 힘을 불어넣어주는 다사로운 응답 편지 (따뜻하고 정돈된 어투)
- affirmation: 가슴 깊이 간직할 수 있는, 자책감을 털어낼 수 있는 짧은 한 줄 격려 한마디 (예: "오늘의 힘겨움이 선생님의 자질을 대변하지 않습니다. 이미 하실 수 있는 선에서 온 힘을 다하셨습니다.")
- emotions: 일기 텍스트를 고도로 정교하게 분석한 5가지 감정 요소의 비율 총합 100% (정수 수치여야 함)
  - stress: 스트레스 및 번아웃 지수 (%)
  - sadness: 고독, 우울 및 상실감 지수 (%)
  - devotion: 교직에 대한 애정과 책임, 학생들에 대한 안타까움 (%)
  - exhaustion: 육체적 및 감정적 소진 상태 (%)
  - peace: 잔잔함, 평정심 혹은 사소한 행복 지수 (%)

반드시 순수한 JSON으로만 응답해야 합니다.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              feedback: { type: Type.STRING, description: "Empathetic feedback text about the diary entry" },
              affirmation: { type: Type.STRING, description: "A beautiful, memorable healing affirmation quote" },
              emotions: {
                type: Type.OBJECT,
                properties: {
                  stress: { type: Type.INTEGER, description: "Stress percentage" },
                  sadness: { type: Type.INTEGER, description: "Sadness and loneliness percentage" },
                  devotion: { type: Type.INTEGER, description: "Affection and sense of mission percentage" },
                  exhaustion: { type: Type.INTEGER, description: "Exhaustion and fatigue percentage" },
                  peace: { type: Type.INTEGER, description: "Peace and relief percentage" }
                },
                required: ["stress", "sadness", "devotion", "exhaustion", "peace"]
              }
            },
            required: ["feedback", "affirmation", "emotions"]
          }
        }
      });

      analysis = JSON.parse(response.text || "{}");
    } catch (apiErr) {
      console.error("Gemini API diary analysis failure, building safe fallback:", apiErr);
      analysis = {
        feedback: "선생님의 깊은 마음에 위로를 보냅니다. 통신 연결 상태로 인해 감정 지수 분석이 생략되었으나, 선생님의 오늘 하루도 그 자체로 가치 가득합니다.",
        affirmation: "선생님은 이미 존재 자체로 충분히 훌륭하며, 이미 할 수 있는 온 힘을 다하고 계십니다.",
        emotions: {
          stress: 20,
          sadness: 20,
          devotion: 20,
          exhaustion: 20,
          peace: 20
        }
      };
    }

    const newEntry: DiaryItem = {
      id: "diary-" + Date.now(),
      date: new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" }),
      title,
      content,
      mood: mood || "peace",
      analysis,
      createdAt: new Date().toISOString()
    };

    savedDiaries.unshift(newEntry);
    res.json(newEntry);
  } catch (error: any) {
    console.error("Diary entry creation error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// API: Delete a server-side diary
app.delete("/api/diaries/:id", (req, res) => {
  const { id } = req.params;
  savedDiaries = savedDiaries.filter(d => d.id !== id);
  res.json({ status: "success" });
});

// Vite / static file serving integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Teacher Comfort Counseling Center running on port ${PORT}`);
  });
}

startServer();
