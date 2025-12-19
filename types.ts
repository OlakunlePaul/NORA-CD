export interface Project {
  id: string;
  title: string;
  client: string;
  year: string;
  category: string;
  videoUrl: string;
  posterUrl: string;
}

export enum MenuState {
  CLOSED,
  OPEN
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}