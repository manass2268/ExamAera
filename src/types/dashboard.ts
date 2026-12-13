export type ExamType = 'CT-1' | 'CT-2' | 'PUT';

export type PaperStatus = 'Published' | 'Draft';

export type InstitutionFormat = 'FORMAT_A' | 'FORMAT_B';

export interface QuestionPaperSummary {
  id: string;
  subject: string;
  subjectCode: string;
  examType: ExamType;
  courseYear: string;
  formatType: InstitutionFormat;
  lastUpdated: string;
  status: PaperStatus;
  questionsData?: PaperQuestionsState;
}

export interface DashboardMetrics {
  totalPapers: number;
  publishedPapers: number;
  draftPapers: number;
}

export interface TeacherProfile {
  name: string;
  designation: string;
  department: string;
  institutionName: string;
  supportedFormats: InstitutionFormat[];
}

export interface CreatePaperMetadata {
  examType: ExamType;
  course: string;
  year: string;
  subject: string;
  subjectCode: string;
}

export interface SectionCQuestionPair {
  questionNumber: 3 | 4 | 5 | 6 | 7;
  a: string;
  b: string;
}

export interface PaperQuestionsState {
  sectionA: string[]; // 7 parts: (a) to (g)
  sectionB: string[]; // 5 parts: (a) to (e)
  sectionC: SectionCQuestionPair[]; // Q3 to Q7, each with (a) and (b)
}