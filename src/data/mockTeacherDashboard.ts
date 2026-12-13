import type {
  DashboardMetrics,
  QuestionPaperSummary,
  TeacherProfile,
} from '../types/dashboard';

export const MOCK_TEACHER_PROFILE: TeacherProfile = {
  name: 'Prof. Ananya Sharma',
  designation: 'Assistant Professor',
  department: 'Department of Computer Science & Design',
  institutionName: 'Krishna Institute of Technology, Kanpur',
  supportedFormats: ['FORMAT_A', 'FORMAT_B'],
};

export const MOCK_DASHBOARD_METRICS: DashboardMetrics = {
  totalPapers: 18,
  publishedPapers: 13,
  draftPapers: 5,
};

export const MOCK_RECENT_PAPERS: QuestionPaperSummary[] = [
  {
    id: 'qp-101',
    subject: 'Data Structures & Algorithms',
    subjectCode: 'BCS-301',
    examType: 'CT-1',
    courseYear: 'BCA / 2nd Year',
    formatType: 'FORMAT_A',
    lastUpdated: '12 Dec 2026, 04:30 PM',
    status: 'Published',
  },
  {
    id: 'qp-102',
    subject: 'Database Management Systems',
    subjectCode: 'BCS-302',
    examType: 'CT-2',
    courseYear: 'BCA / 2nd Year',
    formatType: 'FORMAT_B',
    lastUpdated: '11 Dec 2026, 11:15 AM',
    status: 'Draft',
  },
  {
    id: 'qp-103',
    subject: 'Operating Systems',
    subjectCode: 'BCS-401',
    examType: 'PUT',
    courseYear: 'B.Tech CSE / 2nd Year',
    formatType: 'FORMAT_A',
    lastUpdated: '09 Dec 2026, 02:20 PM',
    status: 'Published',
  },
  {
    id: 'qp-104',
    subject: 'Object Oriented Programming with Java',
    subjectCode: 'BCS-304',
    examType: 'CT-1',
    courseYear: 'BCA / 2nd Year',
    formatType: 'FORMAT_B',
    lastUpdated: '07 Dec 2026, 05:45 PM',
    status: 'Draft',
  },
  {
    id: 'qp-105',
    subject: 'Computer Networks',
    subjectCode: 'BCS-502',
    examType: 'PUT',
    courseYear: 'B.Tech CSE / 3rd Year',
    formatType: 'FORMAT_A',
    lastUpdated: '04 Dec 2026, 10:05 AM',
    status: 'Published',
  },
];
