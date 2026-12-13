import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TeacherLayout } from './components/layout/TeacherLayout';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { QuestionPapers } from './pages/teacher/QuestionPapers';
import { MyPapers } from './pages/teacher/MyPapers';
import { Academic } from './pages/teacher/Academic';
import { Reports } from './pages/teacher/Reports';
import { QuestionPaperEditor } from './pages/teacher/QuestionPaperEditor';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />

        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="editor" element={<QuestionPaperEditor />} />
          <Route path="question-papers" element={<QuestionPapers />} />
          <Route path="my-papers" element={<MyPapers />} />
          <Route path="academic" element={<Academic />} />
          <Route path="reports" element={<Reports />} />
        </Route>

        <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;