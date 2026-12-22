export interface CodeBlockData { title: string; lang: string; code: string; explain?: string[] }
export interface EquationData { formula: string; symbols: [string, string][]; example?: string }
export interface LessonSection {
  heading: string;
  body: string[];
  bullets?: string[];
  equation?: EquationData;
  code?: CodeBlockData;
}
export interface QuizQuestion {
  q: string;
  options: { label: string; correct?: boolean; why: string }[];
  reveal: string;
}
export interface RepoLink { label: string; path: string }
export interface Lesson {
  id: string;
  moduleId: string;
  coord: string; // e.g. 06.02
  title: string;
  subtitle: string;
  minutes: number;
  origin: "core" | "foundation" | "mixed";
  objectives: string[];
  why: string;
  sections: LessonSection[];
  playground?: string;
  repoLinks: RepoLink[];
  connections: string[];
  takeaways: string[];
  quiz: QuizQuestion[];
}
