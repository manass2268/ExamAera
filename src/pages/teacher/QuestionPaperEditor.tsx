import React, { useState, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Printer,
  CheckCircle2,
  FileEdit,
  FileText,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import type {
  CreatePaperMetadata,
  PaperStatus,
  QuestionPaperSummary,
} from '../../types/dashboard';
import {
  KIOT_SAVED_TEMPLATE_SLOTS,
  mapSequenceToKiotTemplate,
} from '../../config/kiotPaperTemplate';
import { KiotPaperTemplate } from '../../components/papers/KiotPaperTemplate';

const STORAGE_KEY = 'examinara_teacher_papers_live_v1';

export const QuestionPaperEditor: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const inputRefs = useRef<(HTMLTextAreaElement | null)[]>([]);

  const metadata: CreatePaperMetadata = (location.state as {
    metadata?: CreatePaperMetadata;
  })?.metadata || {
    examType: 'PUT',
    course: 'BCA',
    year: 'II YEAR (III SEMESTER)',
    subject: 'OBJECT ORIENTED PROGRAMMING IN C++',
    subjectCode: 'BBC 301',
  };

  const [questionSequence, setQuestionSequence] = useState<string[]>(() =>
    Array(22).fill('')
  );

  const mappedQuestions = useMemo(
    () => mapSequenceToKiotTemplate(questionSequence),
    [questionSequence]
  );

  const filledCount = useMemo(
    () => questionSequence.filter((q) => q.trim().length > 0).length,
    [questionSequence]
  );

  const handleQuestionChange = (index: number, value: string) => {
    const lines = value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length > 1) {
      setQuestionSequence((prev) => {
        const next = [...prev];
        lines.forEach((line, offset) => {
          if (index + offset < 22) {
            next[index + offset] = line.replace(
              /^(\d+[\.\)]\s*|\(?[a-gA-G][\.\)]\s*)/,
              ''
            );
          }
        });
        return next;
      });
      return;
    }

    setQuestionSequence((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    index: number
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSavePaper = (status: PaperStatus) => {
    const newPaper: QuestionPaperSummary = {
      id: `qp-${Date.now()}`,
      subject: metadata.subject,
      subjectCode: metadata.subjectCode,
      examType: metadata.examType,
      courseYear: `${metadata.course} / ${metadata.year}`,
      formatType: 'FORMAT_A',
      lastUpdated: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      status,
      questionsData: mappedQuestions,
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: QuestionPaperSummary[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([newPaper, ...existing])
      );
    } catch {
      // ignore storage errors
    }

    navigate('/teacher/dashboard');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-2xs sm:flex-row sm:items-center print:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/teacher/dashboard')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-semibold text-slate-900 sm:text-base">
                {metadata.subject} ({metadata.subjectCode})
              </h1>
              <span className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
                {metadata.examType}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {metadata.course} • {metadata.year} • Saved KIOT Template Active
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setQuestionSequence(Array(22).fill(''))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            <span>Print / PDF</span>
          </button>

          <button
            type="button"
            onClick={() => handleSavePaper('Draft')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-purple-50 px-3.5 py-2 text-xs font-medium text-purple-700 hover:bg-purple-100"
          >
            <FileEdit className="h-3.5 w-3.5" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={() => handleSavePaper('Published')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-medium text-white shadow-2xs hover:bg-purple-700"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Publish Paper</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-2xs lg:col-span-5 print:hidden">
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-purple-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Sequential Question Input
                </h2>
              </div>
              <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 tabular-nums">
                {filledCount} / 22 Filled
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Questions sequence mein type karein (Enter for next). Saved template mein automatic section aur numbering set ho jayegi.
            </p>
          </div>

          <div className="max-h-[calc(100vh-245px)] space-y-3 overflow-y-auto p-5">
            {KIOT_SAVED_TEMPLATE_SLOTS.map((slot, idx) => {
              const showSectionDivider =
                idx === 0 ||
                KIOT_SAVED_TEMPLATE_SLOTS[idx - 1].section !== slot.section;

              return (
                <React.Fragment key={slot.displayCode}>
                  {showSectionDivider && (
                    <div className="sticky top-0 z-10 flex items-center justify-between rounded-lg border border-purple-100 bg-purple-50/95 px-3 py-1.5">
                      <span className="text-[11px] font-bold tracking-wide text-purple-800">
                        {slot.section}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-purple-700">
                        <Sparkles className="h-3 w-3" />
                        Auto-Mapped
                      </span>
                    </div>
                  )}

                  <div className="rounded-lg border border-slate-200/80 bg-white p-3 focus-within:border-purple-400">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={`q-seq-${idx}`}
                        className="text-xs font-semibold text-slate-800"
                      >
                        Q.{idx + 1}{' '}
                        <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                          {slot.displayCode}
                        </span>
                      </label>
                      <span className="text-[11px] text-slate-400">
                        {slot.marksHint}
                      </span>
                    </div>

                    <textarea
                      id={`q-seq-${idx}`}
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      rows={2}
                      value={questionSequence[idx]}
                      onChange={(e) => handleQuestionChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      placeholder={`Enter question for ${slot.displayCode}...`}
                      className="mt-1.5 w-full resize-none border-0 bg-transparent p-0 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:ring-0 focus:outline-none"
                    />
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-100/80 p-4 sm:p-6 lg:col-span-7 print:border-none print:bg-white print:p-0">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500 print:hidden">
            <span className="font-medium text-slate-700">
              Live Original Paper Preview (Saved KIOT Template)
            </span>
            <span>Auto-Updated • A4 Print Ready</span>
          </div>

          <div className="max-h-[calc(100vh-225px)] overflow-y-auto pb-4 print:max-h-none print:overflow-visible">
            <KiotPaperTemplate metadata={metadata} questions={mappedQuestions} />
          </div>
        </div>
      </div>
    </div>
  );
};
