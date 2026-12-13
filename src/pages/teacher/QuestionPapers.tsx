import React, { useState, useMemo } from 'react';
import { Search, Eye, FileText, Layers } from 'lucide-react';
import { MOCK_RECENT_PAPERS } from '../../data/mockTeacherDashboard';
import type { ExamType, QuestionPaperSummary } from '../../types/dashboard';
import { PaperPreviewModal } from '../../components/papers/PaperPreviewModal';

const STORAGE_KEY = 'examinara_teacher_papers_live_v1';

export const QuestionPapers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [examFilter, setExamFilter] = useState<'ALL' | ExamType>('ALL');
  const [previewPaper, setPreviewPaper] =
    useState<QuestionPaperSummary | null>(null);

  const papers: QuestionPaperSummary[] = useMemo(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return MOCK_RECENT_PAPERS;
  }, []);

  const filteredPapers = useMemo(() => {
    return papers.filter((paper) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        paper.subject.toLowerCase().includes(q) ||
        paper.subjectCode.toLowerCase().includes(q) ||
        paper.courseYear.toLowerCase().includes(q);
      const matchesExam = examFilter === 'ALL' || paper.examType === examFilter;
      return matchesSearch && matchesExam;
    });
  }, [papers, searchQuery, examFilter]);

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 md:flex-row md:items-center">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Question Papers Repository
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Browse institution-standardized CT-1, CT-2, and PUT question papers.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subject or code..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-purple-500 focus:outline-none sm:w-60"
            />
          </div>

          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as 'ALL' | ExamType)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="ALL">All Exam Types</option>
            <option value="CT-1">CT-1</option>
            <option value="CT-2">CT-2</option>
            <option value="PUT">PUT</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPapers.map((paper) => (
          <div
            key={paper.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-colors hover:border-purple-200"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                  {paper.examType}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    paper.status === 'Published'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      paper.status === 'Published'
                        ? 'bg-emerald-500'
                        : 'bg-amber-500'
                    }`}
                  />
                  {paper.status}
                </span>
              </div>

              <h2 className="mt-3 text-base font-semibold text-slate-900">
                {paper.subject}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {paper.subjectCode} • {paper.courseYear}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium text-purple-700">
                <Layers className="h-3.5 w-3.5 text-purple-600" />
                <span>
                  {paper.formatType === 'FORMAT_A' ? 'Format A' : 'Format B'}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <FileText className="h-3.5 w-3.5" />
                {paper.lastUpdated}
              </span>

              <button
                type="button"
                onClick={() => setPreviewPaper(paper)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Eye className="h-3.5 w-3.5 text-slate-500" />
                <span>Preview</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <PaperPreviewModal
        paper={previewPaper}
        onClose={() => setPreviewPaper(null)}
      />
    </div>
  );
};
