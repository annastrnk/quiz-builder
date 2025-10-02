

export type QuestionType = 'boolean' | 'input' | 'checkbox';

export type Question = {
  type: QuestionType;
  prompt: string;
  metaRaw?: any; 
  meta?: any; 
};

export type QuizForm = {
  title: string;
  questions: Question[];
};

export type Quiz = {
  id: string;
  title: string;
  questions: Question[];
};