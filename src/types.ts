
export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  emoji: string;
  dataset: string;
  initialCode: string;
  badge: {
    name: string;
    emoji: string;
  };
  questions: Question[];
}

export interface Progress {
  completedProjects: string[];
  badges: string[];
}
