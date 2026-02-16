
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DreamEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
  imageUrl?: string;
  analysis?: string;
  questions?: { q: string; a: string }[];
}

export type TabType = 'chat' | 'memory' | 'tracking' | 'settings';

export interface MoodData {
  name: string;
  value: number;
  color: string;
}

export interface ThemeNode {
  name: string;
  count: number;
  color: string;
}
