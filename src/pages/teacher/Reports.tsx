import React, { useMemo } from 'react';
import { BarChart3, CheckCircle2, FileEdit } from 'lucide-react';
import type { ExamType, QuestionPaperSummary } from '../../types/dashboard';

const STORAGE_KEY = 'examinara_teacher_papers_live_v1';

export const Reports: React.FC = () => {
  const papers: QuestionPaperSummary[] = useMemo(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return [];
  }, []);

  const byExam = useMemo(() => {
    const examTypes: ExamType[] = ['CT-1', 'CT-2', 'PUT'];
    return examTypes.map((type) => {
      const list = papers.filter((p) => p.examType === type);
      return {
        type,
        total: list.length,
        published: list.filter((p) => p.status === 'Published').length,
        draft: list.filter((p) => p.status === 'Draft').length,
      };
    });
  }, [papers]);

  return (
    <div className="space-y-6 text-left">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Paper Submission Reports
            </h1>
            <p className="text-xs text-slate-500">
              Live summary across CT-1, CT-2, and PUT examinations
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {byExam.map((item) => (
          <div
            key={item.type}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700">
                {item.type}
              </span>
              <span className="text-2xl font-semibold text-slate-900 tabular-nums">
                {item.total}
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center justify-between text-emerald-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Published
                </span>
                <span className="font-semibold">{item.published}</span>
              </div>
              <div className="flex items-center justify-between text-amber-700">
                <span className="flex items-center gap-1.5">
                  <FileEdit className="h-3.5 w-3.5" />
                  Drafts
                </span>
                <span className="font-semibold">{item.draft}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
