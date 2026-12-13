import React from 'react';
import type {
  CreatePaperMetadata,
  PaperQuestionsState,
} from '../../types/dashboard';

interface KiotPaperTemplateProps {
  metadata: CreatePaperMetadata;
  questions: PaperQuestionsState;
}

const SECTION_A_LABELS = ['(a)', '(b)', '(c)', '(d)', '(e)', '(f)', '(g)'];
const SECTION_B_LABELS = ['(a)', '(b)', '(c)', '(d)', '(e)'];

export const KiotPaperTemplate: React.FC<KiotPaperTemplateProps> = ({
  metadata,
  questions,
}) => {
  const examHeading =
    metadata.examType === 'PUT'
      ? 'PRE UNIVERSITY EXAM (ODD Semester) 2026-27'
      : metadata.examType === 'CT-1'
        ? 'CLASS TEST - I (ODD Semester) 2026-27'
        : 'CLASS TEST - II (ODD Semester) 2026-27';

  return (
    <div
      id="kiot-a4-paper"
      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
      className="mx-auto w-full max-w-[794px] bg-white px-8 py-9 text-[#111111] shadow-sm ring-1 ring-slate-300 sm:px-12 sm:py-11 print:max-w-none print:p-0 print:shadow-none print:ring-0"
    >
      <div className="mb-3 flex justify-end text-[13.5px] font-bold tracking-tight">
        <span>Roll No:...............................</span>
      </div>

      <div className="text-center leading-[1.35]">
        <h1 className="text-[16px] font-bold tracking-[0.02em] uppercase sm:text-[17px]">
          KRISHNA INSTITUTE OF TECHNOLOGY, KANPUR
        </h1>
        <p className="text-[14px] font-bold sm:text-[14.5px]">{examHeading}</p>
        <p className="text-[14px] font-bold uppercase sm:text-[14.5px]">
          {metadata.course} {metadata.year}
        </p>
        <p className="text-[14px] font-bold uppercase sm:text-[14.5px]">
          {metadata.subject} ({metadata.subjectCode})
        </p>
      </div>

      <div className="mt-3 mb-4 flex items-center justify-between text-[13.5px] font-bold">
        <span>Time: 3:00 Hrs.</span>
        <span>Max. Marks: 70</span>
      </div>

      <div className="mt-2">
        <h2 className="text-center text-[14px] font-bold tracking-wide">
          (SECTION-A)
        </h2>

        <div className="mt-2 flex items-baseline justify-between text-[13.5px] font-bold">
          <p className="italic">
            1. Attempt <span className="font-bold">all</span> parts of the following.
          </p>
          <span className="shrink-0 pl-4 not-italic">(2 x 7 = 14)</span>
        </div>

        <div className="mt-2 space-y-1.5 pl-5 text-[13.5px] leading-[1.4] sm:pl-7">
          {SECTION_A_LABELS.map((label, idx) => {
            const text = questions.sectionA[idx]?.trim();
            return (
              <div key={label} className="flex items-start gap-2.5">
                <span className="w-6 shrink-0 font-bold">{label}</span>
                <p className="flex-1 whitespace-pre-wrap">
                  {text || (
                    <span className="text-slate-400 italic">
                      [Question 1{label} auto-appears here...]
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-center text-[14px] font-bold tracking-wide">
          (SECTION-B)
        </h2>

        <div className="mt-2 flex items-baseline justify-between text-[13.5px] font-bold">
          <p className="italic">
            2. Attempt <span className="font-bold">any three</span> parts of the following.
          </p>
          <span className="shrink-0 pl-4 not-italic">(7 x 3 = 21)</span>
        </div>

        <div className="mt-2 space-y-1.5 pl-5 text-[13.5px] leading-[1.4] sm:pl-7">
          {SECTION_B_LABELS.map((label, idx) => {
            const text = questions.sectionB[idx]?.trim();
            return (
              <div key={label} className="flex items-start gap-2.5">
                <span className="w-6 shrink-0 font-bold">{label}</span>
                <p className="flex-1 whitespace-pre-wrap">
                  {text || (
                    <span className="text-slate-400 italic">
                      [Question 2{label} auto-appears here...]
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-center text-[14px] font-bold tracking-wide">
          (SECTION-C)
        </h2>

        <div className="mt-2 space-y-4">
          {questions.sectionC.map((item) => (
            <div key={item.questionNumber}>
              <div className="flex items-baseline justify-between text-[13.5px] font-bold">
                <p className="italic">
                  {item.questionNumber}. Attempt{' '}
                  <span className="font-bold">any one</span> part of the following.
                </p>
                <span className="shrink-0 pl-4 not-italic">(7 x 1 = 7)</span>
              </div>

              <div className="mt-1.5 space-y-1.5 pl-5 text-[13.5px] leading-[1.4] sm:pl-7">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 shrink-0 font-bold">(a)</span>
                  <p className="flex-1 whitespace-pre-wrap">
                    {item.a.trim() || (
                      <span className="text-slate-400 italic">
                        [Question {item.questionNumber}(a) auto-appears here...]
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-6 shrink-0 font-bold">(b)</span>
                  <p className="flex-1 whitespace-pre-wrap">
                    {item.b.trim() || (
                      <span className="text-slate-400 italic">
                        [Question {item.questionNumber}(b) auto-appears here...]
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
