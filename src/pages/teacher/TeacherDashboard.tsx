import React, { useState } from 'react';
import {
  Plus,
  FileText,
  CheckCircle2,
  FileEdit,
  Eye,
  Pencil,
  Info,
} from 'lucide-react';
import {
  MOCK_DASHBOARD_METRICS,
  MOCK_RECENT_PAPERS,
} from '../../data/mockTeacherDashboard';
import type { QuestionPaperSummary } from '../../types/dashboard';
import { PaperPreviewModal } from '../../components/papers/PaperPreviewModal';

export const TeacherDashboard: React.FC = () => {
  const [papers] = useState<QuestionPaperSummary[]>(MOCK_RECENT_PAPERS);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [previewPaper, setPreviewPaper] =
    useState<QuestionPaperSummary | null>(null);
  const metrics = MOCK_DASHBOARD_METRICS;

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
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Welcome, Teacher
          </h1>
          <p className="max-w-2xl text-sm text-slate-500">
            Manage your CT-1, CT-2, and PUT question papers. Institution paper formats
            (Format A &amp; Format B) and layout rules are applied automatically by
            ExaminAra.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreatePaperClick}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-2xs transition-colors duration-150 hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:outline-none"
        >
          <Plus className="h-4 w-4" />
          <span>Create Question Paper</span>
        </button>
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
            className="font-medium text-purple-700 hover:text-purple-900"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <section aria-label="Question Paper Summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                  {card.title}
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
              </div>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </section>

      {/* Recent Question Papers Table */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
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
              {papers.map((paper, index) => (
                <tr
                  key={paper.id}
                  className="transition-colors duration-100 hover:bg-slate-50/80"
                >
                  <td className="px-6 py-4 font-medium whitespace-nowrap text-slate-500">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{paper.subject}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                      <span>{paper.subjectCode}</span>
                      <span>•</span>
                      <span className="text-purple-700">
                        {paper.formatType === 'FORMAT_A' ? 'Format A' : 'Format B'}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                      {paper.examType}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {paper.courseYear}
                  </td>

                  <td className="px-6 py-4 text-xs whitespace-nowrap text-slate-500">
                    {paper.lastUpdated}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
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

                  <td className="px-6 py-4 text-right whitespace-nowrap">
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
                        onClick={() =>
                          setNoticeMessage(
                            `Editor for "${paper.subject}" (${paper.examType}) will unlock once the Question Paper Editor module is added.`
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50/60 px-2.5 py-1.5 text-xs font-medium text-purple-700 transition-colors hover:bg-purple-100/70"
                        title="Edit Paper"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PaperPreviewModal
        paper={previewPaper}
        onClose={() => setPreviewPaper(null)}
      />
    </div>
  );
};