import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type {
  DashboardMetrics,
  PaperStatus,
  QuestionPaperSummary,
} from '../types/dashboard';
import { MOCK_RECENT_PAPERS } from '../data/mockTeacherDashboard';

interface PapersContextValue {
  papers: QuestionPaperSummary[];
  metrics: DashboardMetrics;
  togglePaperStatus: (id: string) => void;
  deletePaper: (id: string) => void;
  resetDemoData: () => void;
}

const PapersContext = createContext<PapersContextValue | undefined>(undefined);

const STORAGE_KEY = 'examinara_teacher_papers_v1';

export const PapersProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [papers, setPapers] = useState<QuestionPaperSummary[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial mock data
    }
    return MOCK_RECENT_PAPERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(papers));
    } catch {
      // Ignore storage quota errors
    }
  }, [papers]);

  const metrics = useMemo<DashboardMetrics>(() => {
    const totalPapers = papers.length;
    const publishedPapers = papers.filter((p) => p.status === 'Published').length;
    const draftPapers = papers.filter((p) => p.status === 'Draft').length;
    return { totalPapers, publishedPapers, draftPapers };
  }, [papers]);

  const formatCurrentTimestamp = () => {
    const now = new Date();
    return now.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const togglePaperStatus = (id: string) => {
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

  const deletePaper = (id: string) => {
    setPapers((prev) => prev.filter((paper) => paper.id !== id));
  };

  const resetDemoData = () => {
    setPapers(MOCK_RECENT_PAPERS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <PapersContext.Provider
      value={{
        papers,
        metrics,
        togglePaperStatus,
        deletePaper,
        resetDemoData,
      }}
    >
      {children}
    </PapersContext.Provider>
  );
};

export const usePapers = (): PapersContextValue => {
  const ctx = useContext(PapersContext);
  if (!ctx) {
    throw new Error('usePapers must be used within a PapersProvider');
  }
  return ctx;
};