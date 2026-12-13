import React, { useState, useMemo } from 'react';
import { Search, Eye, Pencil } from 'lucide-react';
import { MOCK_RECENT_PAPERS } from '../../data/mockTeacherDashboard';
import {
  ExamType,
  PaperStatus,
  QuestionPaperSummary,
} from '../../types/dashboard';
import { PaperPreviewModal } from '../../components/papers/PaperPreviewModal';

export const MyPapers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | PaperStatus>('ALL');
  const [examFilter, setExamFilter] = useState<'ALL' | ExamType>('ALL');
  const [selectedPaper, setSelectedPaper] =
    useState<QuestionPaperSummary | null>(null);

  const filteredPapers = useMemo(() => {
    return MOCK_RECENT_PAPERS.filter((paper) => {
      const matchesSearch =
        paper.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.subjectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.courseYear.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'ALL' || paper.status === statusFilter;
      const matchesExam =
        examFilter === 'ALL' || paper.examType === examFilter;

      return matchesSearch && matchesStatus && matchesExam;
    });
  }, [searchQuery, statusFilter, examFilter]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          My Papers
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View and manage all your drafted and published question papers.
        </p>

        {/* Filters Bar */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Status Tabs */}
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(['ALL', 'Published', 'Draft'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === status
                    ? 'bg-white text-purple-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status === 'ALL' ? 'All Papers' : status}
              </button>
            ))}
          </div>

          {/* Search & Exam Type Filter */}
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
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-6 py-3.5">S.No.</th>
                <th className="px-6 py-3.5">Subject</th>
                <th className="px-6 py-3.5">Exam Type</th>
                <th className="px-6 py-3.5">Course / Year</th>
                <th className="px-6 py-3.5">Last Updated</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPapers.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No question papers match your current filters.
                  </td>
                </tr>
              ) : (
                filteredPapers.map((paper, index) => (
                  <tr
                    key={paper.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-6 py-4 font-medium text-slate-500">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">
                        {paper.subject}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {paper.subjectCode} •{' '}
                        <span className="text-purple-700">
                          {paper.formatType === 'FORMAT_A'
                            ? 'Format A'
                            : 'Format B'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-md border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                        {paper.examType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {paper.courseYear}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {paper.lastUpdated}
                    </td>
                    <td className="px-6 py-4">
                      {paper.status === 'Published' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedPaper(paper)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5 text-slate-500" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedPaper(paper)}
                          className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50/60 px-2.5 py-1.5 text-xs font-medium text-purple-700 hover:bg-purple-100/70"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <PaperPreviewModal
        paper={selectedPaper}
        onClose={() => setSelectedPaper(null)}
      />
    </div>
  );
};