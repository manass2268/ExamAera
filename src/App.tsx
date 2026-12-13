import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TeacherLayout } from './components/layout/TeacherLayout';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { MyPapers } from './pages/teacher/MyPapers';

const SectionPlaceholder: React.FC<{ title: string }> = ({ title }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
    <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
    <p className="mt-1 text-sm text-slate-500">
      This module is scheduled for the next implementation phase.
    </p>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />

        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route
            path="question-papers"
            element={<SectionPlaceholder title="Question Papers" />}
          />
          <Route path="my-papers" element={<MyPapers />} />
          <Route
            path="academic"
            element={<SectionPlaceholder title="Academic" />}
          />
          <Route
            path="reports"
            element={<SectionPlaceholder title="Reports" />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;