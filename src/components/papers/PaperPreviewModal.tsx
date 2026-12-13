import React from 'react';
import { X, FileText, CheckCircle2, FileEdit, Layers } from 'lucide-react';
import type { QuestionPaperSummary } from '../../types/dashboard';

interface PaperPreviewModalProps {
  paper: QuestionPaperSummary | null;
  onClose: () => void;
}

export const PaperPreviewModal: React.FC<PaperPreviewModalProps> = ({
  paper,
  onClose,
}) => {
  if (!paper) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {paper.subject}
              </h3>
              <p className="text-xs text-slate-500">
                {paper.subjectCode} • {paper.courseYear}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                Exam Type
              </p>
              <p className="mt-1 font-semibold text-purple-700">
                {paper.examType}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-3">
              <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                Status
              </p>
              <div className="mt-1 flex items-center gap-1.5 font-medium">
                {paper.status === 'Published' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-700">Published</span>
                  </>
                ) : (
                  <>
                    <FileEdit className="h-4 w-4 text-amber-600" />
                    <span className="text-amber-700">Draft</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-purple-100 bg-purple-50/50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-900">
              <Layers className="h-4 w-4 text-purple-600" />
              <span>
                Institution Template:{' '}
                {paper.formatType === 'FORMAT_A' ? 'Format A' : 'Format B'}
              </span>
            </div>
            <p className="mt-1 text-xs text-purple-800/80">
              Section structure, marking scheme, fonts, and page margins are
              automatically enforced by ExaminAra.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span>Last Updated</span>
            <span className="font-medium text-slate-700">
              {paper.lastUpdated}
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50/50 px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
