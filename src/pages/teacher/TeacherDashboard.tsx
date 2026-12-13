import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  FileText,
  CheckCircle2,
  FileEdit,
  Eye,
  Info,
  Search,
  RefreshCw,
  ArrowUpRight,
} from 'lucide-react';
import { MOCK_RECENT_PAPERS } from '../../data/mockTeacherDashboard';
import type {
  ExamType,
  PaperStatus,
  QuestionPaperSummary,
} from '../../types/dashboard';
import { PaperPreviewModal } from '../../components/papers/PaperPreviewModal';

const STORAGE_KEY = 'examinara_teacher_papers_v1';

export const TeacherDashboard: React.FC = () => {
  const [papers, setPapers] = useState<QuestionPaperSummary[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to mock data
    }
    return MOCK_RECENT_PAPERS;
  });

  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [previewPaper, setPreviewPaper] =
    useState<QuestionPaperSummary | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [examFilter, setExamFilter] = useState<'ALL' | ExamType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | PaperStatus>('ALL');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(papers));
    } catch {
      // Ignore storage errors
    }
  }, [papers]);

  // Real-time calculated metrics from current papers list
  const metrics = useMemo(() => {
    const totalPapers = papers.length;
    const publishedPapers = papers.filter((p) => p.status === 'Published').length;
    const draftPapers = papers.filter((p) => p.status === 'Draft').length;
    return { totalPapers, publishedPapers, draftPapers };
  }, [papers]);

  const filteredPapers = useMemo(() => {
    return papers.filter((paper) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        paper.subject.toLowerCase().includes(q) ||
        paper.subjectCode.toLowerCase().includes(q) ||
        paper.courseYear.toLowerCase().includes(q);
      const matchesExam = examFilter === 'ALL' || paper.examType === examFilter;
      const matchesStatus =
        statusFilter === 'ALL' || paper.status === statusFilter;
      return matchesSearch && matchesExam && matchesStatus;
    });
  }, [papers, searchQuery, examFilter, statusFilter]);

  const formatCurrentTimestamp = () => {
    return new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const handleToggleStatus = (id: string) => {
    setPapers((prev) =>
      prev.map((paper) => {
        if (paper.id !== id) return paper;
        const nextStatus: PaperStatus =
          paper.status === 'Published' ? 'Draft' : 'Published';
        return {
          ...paper,
          status: nextStatus,
          lastUpdated: formatCurrentTimestamp(),
        };
      })
    );
  };

  const handleResetData = () => {
    setPapers(MOCK_RECENT_PAPERS);
    localStorage.removeItem(STORAGE_KEY);
    setNoticeMessage('Sample question papers reset to default.');
  };

  const handleCreatePaperClick = () => {
    setNoticeMessage(
      'Question Paper Editor will open here in the next phase. Paper layout, marks, and institution formatting (Format A & B) are handled automatically.'
    );
  };

  const summaryCards = [
    {
      title: 'Total Papers',
      value: metrics.totalPapers,
      subtitle: 'All assigned subjects',
      icon: FileText,
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Published Papers',
      value: metrics.publishedPapers,
      subtitle: 'Finalized for examination',
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Draft Papers',
      value: metrics.draftPapers,
      subtitle: 'Pending completion',
      icon: FileEdit,
      iconBg: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Welcome Section */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 lg:flex-row lg:items-center">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Welcome, Teacher
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-500">
            Manage your CT-1, CT-2, and PUT question papers. Institution paper formats
            (Format A &amp; Format B) and layout rules are applied automatically by
            ExaminAra.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetData}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
            title="Reset sample data"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleCreatePaperClick}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-2xs transition-colors duration-150 hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:outline-none"
          >
            <Plus className="h-4 w-4" />
            <span>Create Question Paper</span>
          </button>
        </div>
      </div>

      {/* Lightweight Scope Banner */}
      {noticeMessage && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-purple-200 bg-purple-50/70 px-4 py-3 text-xs text-purple-900">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-purple-600" />
            <span>{noticeMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setNoticeMessage(null)}
            className="shrink-0 font-medium text-purple-700 hover:text-purple-900"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Dynamic Summary Cards */}
      <section
        aria-label="Question Paper Summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-colors hover:border-purple-200"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                  {card.title}
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </section>

      {/* Recent Question Papers Section */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Recent Question Papers
              </h2>
              <p className="text-xs text-slate-500">
                Auto-formatted according to configured institution templates
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              Supported: CT-1 • CT-2 • PUT
            </span>
          </div>

          {/* Real-Time Search & Filter Bar */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex w-fit rounded-lg border border-slate-200 bg-slate-50 p-1">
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
                  {status === 'ALL' ? 'All' : status}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject, code, course..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <select
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value as 'ALL' | ExamType)}
                aria-label="Filter by Exam Type"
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

        {/* Desktop & Tablet Table View (md and above) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <th className="w-16 px-5 py-3.5">S.No.</th>
                <th className="min-w-[230px] px-5 py-3.5">Subject</th>
                <th className="px-5 py-3.5 whitespace-nowrap">Exam Type</th>
                <th className="px-5 py-3.5 whitespace-nowrap">Course / Year</th>
                <th className="px-5 py-3.5 whitespace-nowrap">Last Updated</th>
                <th className="px-5 py-3.5 whitespace-nowrap">Status</th>
                <th className="px-5 py-3.5 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPapers.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No question papers found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredPapers.map((paper, index) => (
                  <tr
                    key={paper.id}
                    className="transition-colors duration-100 hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4 font-medium whitespace-nowrap text-slate-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-900">
                        {paper.subject}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-medium text-slate-600">
                          {paper.subjectCode}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-purple-700">
                          {paper.formatType === 'FORMAT_A'
                            ? 'Format A'
                            : 'Format B'}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-md border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                        {paper.examType}
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-slate-600">
                      {paper.courseYear}
                    </td>

                    <td className="px-5 py-4 text-xs whitespace-nowrap text-slate-500">
                      {paper.lastUpdated}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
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

                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewPaper(paper)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                          title="View Paper"
                        >
                          <Eye className="h-3.5 w-3.5 text-slate-500" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(paper.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50/70 px-2.5 py-1.5 text-xs font-medium text-purple-700 transition-colors hover:bg-purple-100"
                          title="Toggle Published / Draft status"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          <span>
                            {paper.status === 'Draft' ? 'Publish' : 'To Draft'}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Card View (< md) */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filteredPapers.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-slate-500">
              No question papers found matching your filters.
            </div>
          ) : (
            filteredPapers.map((paper, index) => (
              <div key={paper.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-medium text-slate-400">
                      #{index + 1} • {paper.subjectCode}
                    </span>
                    <h3 className="mt-0.5 text-sm font-semibold text-slate-900">
                      {paper.subject}
                    </h3>
                  </div>

                  {paper.status === 'Published' ? (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Published
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      Draft
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 font-medium text-purple-700">
                    {paper.examType}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-purple-700">
                    {paper.formatType === 'FORMAT_A' ? 'Format A' : 'Format B'}
                  </span>
                  <span>{paper.courseYear}</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    {paper.lastUpdated}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewPaper(paper)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <Eye className="h-3.5 w-3.5 text-slate-500" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(paper.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50 px-2.5 py-1.5 text-xs font-medium text-purple-700"
                    >
                      <span>
                        {paper.status === 'Draft' ? 'Publish' : 'To Draft'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <PaperPreviewModal
        paper={previewPaper}
        onClose={() => setPreviewPaper(null)}
      />
    </div>
  );
};