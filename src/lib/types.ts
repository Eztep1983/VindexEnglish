export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Keyword {
  word: string;
  color: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'yesno' | 'fillblank';
  text: string;
  options?: string[];
  correctAnswer: string;
}

export interface Flashcard {
  id: string;
  phrase: string;
  translation: string;
  example: string;
}

export interface StorySegment {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  keywords: Keyword[];
  questions: Question[];
  vocabulary: Flashcard[];
}

export interface Story {
  id: string;
  title: string;
  description: string;
  level: Level;
  thumbnail: string;
  segments: StorySegment[];
}

export interface UserStats {
  completedStories: string[];
  totalScore: number;
  streak: number;
  accuracy: number;
  lastActive: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photoUrl: string;
  level: Level;
  stats: UserStats;
}
