export type ModuleId = 1 | 2 | 3 | 4 | 5;
export interface Choice { id: string; text: string; reason: string }
export interface Question {
  id: string; module: ModuleId; article: number;
  kind: 'knowledge' | 'calculation' | 'scenario';
  prompt: string; choices: Choice[]; correctId: string; explanation: string;
}
export interface Lesson {
  id: ModuleId; article: number; title: string; shortTitle: string; minutes: number;
  intro: string; goals: string[];
  concepts: { term: string; description: string }[];
  sections: { title: string; body: string }[];
  example: { title: string; body: string; answer: string; explanation: string };
  exercise: Question; mistake: string; summary: string;
}
export interface CaseStudy { id: string; title: string; tag: string; module: ModuleId; scenario: string; question: Question }
export interface LegalSource { article: number; title: string; url: string; verifiedAt: string; paragraphs: string[] }
export interface GlossaryTerm { term: string; definition: string; article: number }
