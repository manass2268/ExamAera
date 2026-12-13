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
