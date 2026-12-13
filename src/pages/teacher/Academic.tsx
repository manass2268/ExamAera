import React from 'react';
import { BookOpen, CheckCircle2, Layers } from 'lucide-react';

const ASSIGNED_SUBJECTS = [
  {
    code: 'BBC 301',
    name: 'Object Oriented Programming in C++',
    courseYear: 'BCA / II Year',
    semester: 'Semester III',
    supportedExams: ['CT-1', 'CT-2', 'PUT'],
    assignedFormat: 'KIOT Official A4',
  },
  {
    code: 'BBC 302',
    name: 'Web Technology',
    courseYear: 'BCA / II Year',
    semester: 'Semester III',
    supportedExams: ['CT-1', 'CT-2', 'PUT'],
    assignedFormat: 'KIOT Official A4',
  },
  {
    code: 'BBC 303',
    name: 'Business Communication',
    courseYear: 'BCA / II Year',
    semester: 'Semester III',
    supportedExams: ['CT-1', 'CT-2', 'PUT'],
    assignedFormat: 'KIOT Official A4',
  },
  {
    code: 'BVE 301',
    name: 'Universal Human Values & Professional Ethics',
    courseYear: 'B.Tech-II / BCA-II Year',
    semester: 'Semester III',
    supportedExams: ['CT-1', 'CT-2', 'PUT'],
    assignedFormat: 'KIOT Official A4',
  },
];

export const Academic: React.FC = () => {
  return (
    <div className="space-y-6 text-left">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          Academic &amp; Format Mapping
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Assigned subjects and pre-saved Krishna Institute of Technology paper templates.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ASSIGNED_SUBJECTS.map((item) => (
          <div
            key={item.code}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {item.code} • {item.courseYear} ({item.semester})
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700">
                <Layers className="h-3.5 w-3.5" />
                {item.assignedFormat}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <span>Exams:</span>
                {item.supportedExams.map((ex) => (
                  <span
                    key={ex}
                    className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700"
                  >
                    {ex}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Auto-Layout Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
