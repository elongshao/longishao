export interface Criterion {
  id: string;
  weight: 'F3' | 'F2' | 'F1';
  textEn: string;
  textCn: string;
  evidence: string;
}

export interface SubChapter {
  id: string;
  titleEn: string;
  titleCn: string;
  requirementEn: string;
  requirementCn: string;
  importanceEn: string;
  importanceCn: string;
  criteria: Criterion[];
}

export interface Chapter {
  id: string;
  titleEn: string;
  titleCn: string;
  subChapters: SubChapter[];
}