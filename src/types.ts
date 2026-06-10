export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface RemedyItem {
  title: string;
  description: string;
}

export interface ComfortCardResponse {
  title: string;
  letter: string;
  remedies: RemedyItem[];
}

export type MoodType = "peace" | "stressed" | "sad" | "tired" | "devoted";

export interface DiaryAnalysis {
  feedback: string;
  affirmation: string;
  emotions: {
    stress: number;
    sadness: number;
    devotion: number;
    exhaustion: number;
    peace: number;
  };
}

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  content: string;
  mood: MoodType;
  analysis?: DiaryAnalysis;
  createdAt: string;
}
