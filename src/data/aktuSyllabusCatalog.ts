export type CourseId = 'BCA' | 'BTECH_CSE' | 'BTECH_CSE_AIML';

export type SubjectCategory =
  | 'Core Subject'
  | 'Departmental Elective'
  | 'Open Elective'
  | 'Practical / Lab Subject'
  | 'Mandatory / Non-Credit Subject'
  | 'Project / Internship / Training'
  | 'Audit / Activity-Based Subject';

export type VerificationStatus =
  | 'Verified'
  | 'Partially Verified'
  | 'Unverified';

export interface CatalogSubjectItem {
  code: string;
  name: string;
  category: SubjectCategory;
  electiveGroup?: string;
  scheme: string;
  verificationStatus: VerificationStatus;
  isTheoryExamEligible: boolean;
}

export interface SemesterCatalog {
  semesterId: string;
  semesterLabel: string;
  subjects: CatalogSubjectItem[];
}

export interface AcademicYearCatalog {
  yearId: string;
  yearLabel: string;
  semesters: SemesterCatalog[];
}

export interface CourseCatalog {
  courseId: CourseId;
  courseName: string;
  shortName: string;
  duration: string;
  years: AcademicYearCatalog[];
}

const BTECH_FIRST_YEAR_A_SERIES: AcademicYearCatalog = {
  yearId: 'Y1',
  yearLabel: '1st Year',
  semesters: [
    {
      semesterId: 'S1',
      semesterLabel: 'Semester 1',
      subjects: [
        { code: 'AAS101E', name: 'Quantum Physics and Applications (Physics Group)', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS102D', name: 'Applied Chemistry for Smart Systems (Chemistry Group)', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS103D', name: 'Calculus and Linear Algebra', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AEE101A', name: 'Fundamentals of Electrical Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AEC101A', name: 'Fundamentals of Electronics Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'ACS101', name: 'Programming Languages', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS104', name: 'Introduction to Indian Knowledge System', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS105', name: 'Professional Communication & Technical Writing', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAI101', name: 'Introduction to AI & Prompt Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AME101A', name: 'Fundamentals of Mechanical Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS151', name: 'Applied Physics Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AAS152D', name: 'Applied Chemistry for Smart Systems Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AEE151A', name: 'Electrical Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AEC151A', name: 'Electronics Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'ACE151E', name: 'Computer-Aided Engineering Drawing Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AID151', name: 'Innovation & Design Thinking Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AAS153', name: 'Language Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AAC101', name: 'Environment & Sustainability', category: 'Audit / Activity-Based Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AGP151', name: 'General Proficiency', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
      ],
    },
    {
      semesterId: 'S2',
      semesterLabel: 'Semester 2',
      subjects: [
        { code: 'AAS201E', name: 'Quantum Physics and Applications (Physics Group)', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS202D', name: 'Applied Chemistry for Smart Systems (Chemistry Group)', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS203D', name: 'Numerical Methods', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AEE201A', name: 'Fundamentals of Electrical Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AEC201A', name: 'Fundamentals of Electronics Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'ACS201', name: 'Essentials of Data Structure', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS204', name: 'Introduction to Indian Knowledge System', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS205', name: 'Professional Communication & Technical Writing', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAI201', name: 'Introduction to AI & Prompt Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AME201A', name: 'Fundamentals of Mechanical Engineering', category: 'Core Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: true },
        { code: 'AAS251', name: 'Applied Physics Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AAS252D', name: 'Applied Chemistry for Smart Systems Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AEE251A', name: 'Electrical Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AEC251A', name: 'Electronics Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'ACE251E', name: 'Computer-Aided Engineering Drawing Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AID251', name: 'Innovation & Design Thinking Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AAS253', name: 'Language Lab', category: 'Practical / Lab Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
        { code: 'AGP251', name: 'General Proficiency', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU A-Series', verificationStatus: 'Unverified', isTheoryExamEligible: false },
      ],
    },
  ],
};

const BTECH_SECOND_YEAR_B_SERIES: AcademicYearCatalog = {
  yearId: 'Y2',
  yearLabel: '2nd Year',
  semesters: [
    {
      semesterId: 'S3',
      semesterLabel: 'Semester 3',
      subjects: [
        { code: 'BCS301', name: 'Data Structure', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS302', name: 'Computer Organization and Architecture', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS303', name: 'Discrete Structures & Theory of Logic', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BAS303', name: 'Mathematics-IV', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BVE301', name: 'Universal Human Value and Professional Ethics', category: 'Core Subject', scheme: 'AKTU B-Series / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
        { code: 'BAS301', name: 'Technical Communication', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCC301', name: 'Cyber Security', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCC302', name: 'Python Programming', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS351', name: 'Data Structure Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BCS352', name: 'Computer Organization and Architecture Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BCS353', name: 'Web Designing Workshop', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BCC351', name: 'Internship Assessment / Mini Project', category: 'Project / Internship / Training', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
      ],
    },
    {
      semesterId: 'S4',
      semesterLabel: 'Semester 4',
      subjects: [
        { code: 'BCS401', name: 'Operating System', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS402', name: 'Theory of Automata and Formal Languages', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS403', name: 'Object Oriented Programming with Java', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BAS403', name: 'Mathematics-IV', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BAS401', name: 'Technical Communication', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BVE401', name: 'Universal Human Value and Professional Ethics', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCC401', name: 'Cyber Security', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCC402', name: 'Python Programming', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
        { code: 'BCS451', name: 'Operating System Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BCS452', name: 'Object Oriented Programming with Java Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BCS453', name: 'Cyber Security Workshop', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BVE451', name: 'Sports and Yoga-II', category: 'Audit / Activity-Based Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
        { code: 'BVE452', name: 'NSS-II', category: 'Audit / Activity-Based Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
      ],
    },
  ],
};

export const AKTU_COMPLETE_CATALOG: CourseCatalog[] = [
  {
    courseId: 'BCA',
    courseName: 'Bachelor of Computer Applications (BCA)',
    shortName: 'BCA',
    duration: '3 Years',
    years: [
      {
        yearId: 'Y1',
        yearLabel: '1st Year',
        semesters: [
          {
            semesterId: 'S1',
            semesterLabel: 'Semester 1',
            subjects: [
              { code: 'BBC101', name: 'Fundamentals of Computer', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC102', name: 'Information Systems', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC103', name: 'Problem Solving Using C', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC104', name: 'Communication Skills', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC105', name: 'Environment and Ecology', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BBC151', name: 'Problem Solving Using C Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC152', name: 'Communication Skills Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC107', name: 'Elementary Mathematics Bridge Course (Conditional)', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
            ],
          },
          {
            semesterId: 'S2',
            semesterLabel: 'Semester 2',
            subjects: [
              { code: 'BBC201', name: 'Digital Electronics', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BBC202', name: 'Discrete Mathematics', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BBC203', name: 'Data Structure', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC204', name: 'Professional Communication', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC205A', name: 'Mathematical Foundation', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC251', name: 'Data Structure Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC252', name: 'Professional Communication Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC207', name: 'Elementary Mathematics Bridge Course (Conditional)', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BVA251', name: 'Sports and Yoga', category: 'Audit / Activity-Based Subject', scheme: 'AKTU BCA (BVA Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
            ],
          },
        ],
      },
      {
        yearId: 'Y2',
        yearLabel: '2nd Year',
        semesters: [
          {
            semesterId: 'S3',
            semesterLabel: 'Semester 3',
            subjects: [
              { code: 'BBC301', name: 'Object Oriented Programming in C++', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series) / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
              { code: 'BBC302', name: 'Web Technology', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series) / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
              { code: 'BBC303', name: 'Business Communication', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series) / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
              { code: 'BBC304', name: 'Computer Organization', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series) / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
              { code: 'BVE301', name: 'Universal Human Values and Professional Ethics', category: 'Core Subject', scheme: 'AKTU BCA (BVE Series) / 2026-27', verificationStatus: 'Verified', isTheoryExamEligible: true },
              { code: 'BBC351', name: 'Object Oriented Programming in C++ Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC352', name: 'Web Technology Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
            ],
          },
          {
            semesterId: 'S4',
            semesterLabel: 'Semester 4',
            subjects: [
              { code: 'BBC401', name: 'Java Programming', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC402', name: 'DBMS', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC403', name: 'Operating Systems', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC404', name: 'Technical Communication', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC405', name: 'Indian Tradition, Culture and Society', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BBC451', name: 'Java Programming Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC452', name: 'DBMS Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BVA451', name: 'Sports and Yoga', category: 'Audit / Activity-Based Subject', scheme: 'AKTU BCA (BVA Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
            ],
          },
        ],
      },
      {
        yearId: 'Y3',
        yearLabel: '3rd Year',
        semesters: [
          {
            semesterId: 'S5',
            semesterLabel: 'Semester 5',
            subjects: [
              { code: 'BBC501', name: 'Artificial Intelligence & Machine Learning', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC502', name: 'Python Programming', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC503', name: 'Computer Networks', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC504', name: 'Software Project Management', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC011', name: 'Cryptography & Network Security', category: 'Departmental Elective', electiveGroup: 'Elective-I (BBC011-BBC015)', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC012', name: 'Internet of Things', category: 'Departmental Elective', electiveGroup: 'Elective-I (BBC011-BBC015)', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC013', name: 'Theory of Computation', category: 'Departmental Elective', electiveGroup: 'Elective-I (BBC011-BBC015)', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC014', name: 'Cloud Computing', category: 'Departmental Elective', electiveGroup: 'Elective-I (BBC011-BBC015)', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC015', name: 'Distributed DBMS', category: 'Departmental Elective', electiveGroup: 'Elective-I (BBC011-BBC015)', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC551', name: 'Artificial Intelligence & Machine Learning Lab', category: 'Practical / Lab Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC552', name: 'Mini Project Lab', category: 'Project / Internship / Training', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
            ],
          },
          {
            semesterId: 'S6',
            semesterLabel: 'Semester 6',
            subjects: [
              { code: 'BBC601', name: 'Cyber Security', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC602', name: 'Digital Marketing', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC603', name: 'Software Testing & Quality Assurance', category: 'Core Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: true },
              { code: 'BBC651', name: 'Startup and Entrepreneurial Activity Assessment', category: 'Audit / Activity-Based Subject', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
              { code: 'BBC652', name: 'Project', category: 'Project / Internship / Training', scheme: 'AKTU BCA (BBC Series)', verificationStatus: 'Unverified', isTheoryExamEligible: false },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'BTECH_CSE',
    courseName: 'B.Tech - Computer Science and Engineering (CSE)',
    shortName: 'B.Tech CSE',
    duration: '4 Years',
    years: [
      BTECH_FIRST_YEAR_A_SERIES,
      BTECH_SECOND_YEAR_B_SERIES,
      {
        yearId: 'Y3',
        yearLabel: '3rd Year',
        semesters: [
          {
            semesterId: 'S5',
            semesterLabel: 'Semester 5',
            subjects: [
              { code: 'BCS501', name: 'Database Management System', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS502', name: 'Web Technology', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS503', name: 'Design and Analysis of Algorithm', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS051', name: 'Statistical Computing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS052', name: 'Data Analytics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS053', name: 'Computer Graphics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS054', name: 'Object Oriented System Design with C++', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS055', name: 'Machine Learning Techniques', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS056', name: 'Application of Soft Computing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS057', name: 'Image Processing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS058', name: 'Data Warehousing & Data Mining', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS551', name: 'Database Management System Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS552', name: 'Web Technology Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS553', name: 'Design and Analysis of Algorithm Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS554', name: 'Mini Project or Internship Assessment', category: 'Project / Internship / Training', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BNC501', name: 'Constitution of India', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BNC502', name: 'Essence of Indian Traditional Knowledge', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
            ],
          },
          {
            semesterId: 'S6',
            semesterLabel: 'Semester 6',
            subjects: [
              { code: 'BCS601', name: 'Software Engineering', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS602', name: 'Compiler Design', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS603', name: 'Computer Networks', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS061', name: 'Big Data', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS062', name: 'Augmented & Virtual Reality', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS063', name: 'Blockchain Architecture Design', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS064', name: 'Data Compression', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS651', name: 'Software Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS652', name: 'Compiler Design Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS653', name: 'Computer Networks Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BNC601', name: 'Constitution of India', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BNC602', name: 'Essence of Indian Traditional Knowledge', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
            ],
          },
        ],
      },
      {
        yearId: 'Y4',
        yearLabel: '4th Year',
        semesters: [
          {
            semesterId: 'S7',
            semesterLabel: 'Semester 7',
            subjects: [
              { code: 'BCS701', name: 'Artificial Intelligence', category: 'Core Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS070', name: 'Internet of Things', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS071', name: 'Cloud Computing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS072', name: 'Cryptography and Network Security', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS073', name: 'Design & Development of Applications', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS751', name: 'Artificial Intelligence Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS752', name: 'Mini Project or Internship Assessment', category: 'Project / Internship / Training', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS753', name: 'Project-I', category: 'Project / Internship / Training', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS754', name: 'Startup and Entrepreneurial Activity Assessment', category: 'Audit / Activity-Based Subject', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
            ],
          },
          {
            semesterId: 'S8',
            semesterLabel: 'Semester 8',
            subjects: [
              { code: 'BCS851', name: 'Project-II', category: 'Project / Internship / Training', scheme: 'AKTU B-Series', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
            ],
          },
        ],
      },
    ],
  },
  {
    courseId: 'BTECH_CSE_AIML',
    courseName: 'B.Tech - CSE (Artificial Intelligence & Machine Learning)',
    shortName: 'B.Tech CSE (AI & ML)',
    duration: '4 Years',
    years: [
      BTECH_FIRST_YEAR_A_SERIES,
      BTECH_SECOND_YEAR_B_SERIES,
      {
        yearId: 'Y3',
        yearLabel: '3rd Year',
        semesters: [
          {
            semesterId: 'S5',
            semesterLabel: 'Semester 5',
            subjects: [
              { code: 'BCS501', name: 'Database Management System', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAI501', name: 'Artificial Intelligence', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS503', name: 'Design and Analysis of Algorithm', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAI051', name: 'Mathematical Foundation AI, ML and Data Science', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS058', name: 'Data Warehouse & Data Mining', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS052', name: 'Data Analytics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS054', name: 'Object Oriented System Design with C++', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-I', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAM051', name: 'Cloud Computing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAI052', name: 'Natural Language Processing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS056', name: 'Application of Soft Computing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS057', name: 'Image Processing', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-II', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS551', name: 'Database Management System Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCAI551', name: 'Artificial Intelligence Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS553', name: 'Design and Analysis of Algorithm Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS554', name: 'Mini Project or Internship Assessment', category: 'Project / Internship / Training', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BNC501', name: 'Constitution of India', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BNC502', name: 'Essence of Indian Traditional Knowledge', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
            ],
          },
          {
            semesterId: 'S6',
            semesterLabel: 'Semester 6',
            subjects: [
              { code: 'BCS601', name: 'Software Engineering', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAI601', name: 'Machine Learning Techniques', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS603', name: 'Computer Networks', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAI061', name: 'Cyber Forensic Analytics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCDS061', name: 'Image Analytics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAM061', name: 'Social Media Analytics and Data Analysis', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCAM062', name: 'Stream Processing and Analytics', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-III', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS651', name: 'Software Engineering Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCAI651', name: 'Machine Learning Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS653', name: 'Computer Networks Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BNC601', name: 'Constitution of India', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BNC602', name: 'Essence of Indian Traditional Knowledge', category: 'Mandatory / Non-Credit Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
            ],
          },
        ],
      },
      {
        yearId: 'Y4',
        yearLabel: '4th Year',
        semesters: [
          {
            semesterId: 'S7',
            semesterLabel: 'Semester 7',
            subjects: [
              { code: 'BAI701', name: 'Deep Learning', category: 'Core Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS070', name: 'Internet of Things', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BCS072', name: 'Cryptography & Network Security', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BAI070', name: 'Principles of Generative AI', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BAI071', name: 'Blockchain Architecture Design', category: 'Departmental Elective', electiveGroup: 'Departmental Elective-IV', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: true },
              { code: 'BAI751', name: 'Deep Learning Lab', category: 'Practical / Lab Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS752', name: 'Mini Project or Internship Assessment', category: 'Project / Internship / Training', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS753', name: 'Project-I', category: 'Project / Internship / Training', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
              { code: 'BCS754', name: 'Startup and Entrepreneurial Activity Assessment', category: 'Audit / Activity-Based Subject', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
            ],
          },
          {
            semesterId: 'S8',
            semesterLabel: 'Semester 8',
            subjects: [
              { code: 'BCS851', name: 'Project-II', category: 'Project / Internship / Training', scheme: 'AKTU B-Series AI & ML', verificationStatus: 'Partially Verified', isTheoryExamEligible: false },
            ],
          },
        ],
      },
    ],
  },
];
