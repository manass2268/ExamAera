import React, { useState } from 'react';
import { X, FileText, ArrowRight, AlertCircle } from 'lucide-react';
import type { CreatePaperMetadata, ExamType } from '../../types/dashboard';

interface CreatePaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: (metadata: CreatePaperMetadata) => void;
}

const EXAM_TYPES: ExamType[] = ['CT-1', 'CT-2', 'PUT'];
const COURSES = ['BCA', 'B.Tech CSE', 'B.Tech CSD', 'B.Tech IT', 'MCA'];
const YEARS = [
  'I Year (I Semester)',
  'I Year (II Semester)',
  'II Year (III Semester)',
  'II Year (IV Semester)',
  'III Year (V Semester)',
  'III Year (VI Semester)',
  'IV Year (VII Semester)',
  'IV Year (VIII Semester)',
];

const SUBJECT_PRESETS: Record<string, { name: string; code: string }[]> = {
  BCA: [
    { name: 'Object Oriented Programming in C++', code: 'BBC 301' },
    { name: 'Web Technology', code: 'BBC 302' },
    { name: 'Business Communication', code: 'BBC 303' },
    { name: 'Computer Organization', code: 'BBC 304' },
    { name: 'Universal Human Values & Professional Ethics', code: 'BVE 301' },
  ],
  'B.Tech CSE': [
    { name: 'Universal Human Values & Professional Ethics', code: 'BVE 301' },
    { name: 'Data Structure', code: 'BCS 301' },
    { name: 'Computer Organization and Architecture', code: 'BCS 302' },
  ],
  'B.Tech CSD': [
    { name: 'Data Structure', code: 'BCS 301' },
    { name: 'Object Oriented Programming', code: 'BCS 304' },
  ],
  'B.Tech IT': [
    { name: 'Data Structure', code: 'BCS 301' },
    { name: 'Operating Systems', code: 'BIT 401' },
  ],
  MCA: [
    { name: 'Object Oriented Programming', code: 'KCA 102' },
    { name: 'Database Management Systems', code: 'KCA 202' },
  ],
};

export const CreatePaperModal: React.FC<CreatePaperModalProps> = ({
  isOpen,
  onClose,
  onContinue,
}) => {
  const [examType, setExamType] = useState<ExamType>('PUT');
  const [course, setCourse] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [subjectCode, setSubjectCode] = useState<string>('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreatePaperMetadata, string>>
  >({});

  if (!isOpen) return null;

  const availableSubjects = course ? SUBJECT_PRESETS[course] || [] : [];

  const handleCourseChange = (selectedCourse: string) => {
    setCourse(selectedCourse);
    setSubject('');
    setSubjectCode('');
    if (errors.course) setErrors((prev) => ({ ...prev, course: undefined }));
  };

  const handleSubjectChange = (selectedSubject: string) => {
    setSubject(selectedSubject);
    const matched = availableSubjects.find((s) => s.name === selectedSubject);
    if (matched) {
      setSubjectCode(matched.code);
      setErrors((prev) => ({
        ...prev,
        subject: undefined,
        subjectCode: undefined,
      }));
    } else if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CreatePaperMetadata, string>> = {};
    if (!examType) nextErrors.examType = 'Please select an exam type.';
    if (!course.trim()) nextErrors.course = 'Please select a course.';
    if (!year.trim()) nextErrors.year = 'Please select a year / semester.';
    if (!subject.trim()) nextErrors.subject = 'Please select a subject.';
    if (!subjectCode.trim())
      nextErrors.subjectCode = 'Please enter the subject code.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onContinue({
      examType,
      course: course.trim(),
      year: year.trim(),
      subject: subject.trim(),
      subjectCode: subjectCode.trim().toUpperCase(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Create Question Paper
              </h2>
              <p className="text-xs text-slate-500">
                Select paper details to load the saved KIOT A4 template
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close popup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5" noValidate>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              1. Exam Type <span className="text-rose-500">*</span>
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {EXAM_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setExamType(type)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    examType === type
                      ? 'border-purple-600 bg-purple-50 text-purple-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                2. Course <span className="text-rose-500">*</span>
              </label>
              <select
                value={course}
                onChange={(e) => handleCourseChange(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-purple-500 focus:outline-none"
              >
                <option value="">Select Course</option>
                {COURSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.course && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.course}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                3. Year <span className="text-rose-500">*</span>
              </label>
              <select
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  if (errors.year) setErrors((prev) => ({ ...prev, year: undefined }));
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-purple-500 focus:outline-none"
              >
                <option value="">Select Year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              {errors.year && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.year}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              4. Subject <span className="text-rose-500">*</span>
            </label>
            <select
              value={subject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-purple-500 focus:outline-none"
            >
              <option value="">Select Subject</option>
              {(availableSubjects.length > 0
                ? availableSubjects
                : Object.values(SUBJECT_PRESETS).flat()
              ).map((subj, idx) => (
                <option key={`${subj.code}-${idx}`} value={subj.name}>
                  {subj.name}
                </option>
              ))}
            </select>
            {errors.subject && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              5. Subject Code <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={subjectCode}
              onChange={(e) => {
                setSubjectCode(e.target.value);
                if (errors.subjectCode)
                  setErrors((prev) => ({ ...prev, subjectCode: undefined }));
              }}
              placeholder="Enter Subject Code (e.g., BBC 301)"
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 uppercase placeholder:normal-case placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
            />
            {errors.subjectCode && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.subjectCode}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-4 py-2 text-xs font-medium text-white shadow-2xs hover:bg-purple-700"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
