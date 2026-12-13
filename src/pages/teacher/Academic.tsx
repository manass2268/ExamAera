import React, { useState, useMemo } from 'react';
import { BookOpen, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import {
  AKTU_COMPLETE_CATALOG,
  type CourseId,
  type SubjectCategory,
} from '../../data/aktuSyllabusCatalog';

export const Academic: React.FC = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>('BCA');
  const [selectedYearId, setSelectedYearId] = useState<string>('Y2');
  const [selectedSemesterId, setSelectedSemesterId] = useState<string>('S3');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | SubjectCategory>(
    'ALL'
  );

  const activeCourse = useMemo(
    () =>
      AKTU_COMPLETE_CATALOG.find((c) => c.courseId === selectedCourseId) ||
      AKTU_COMPLETE_CATALOG[0],
    [selectedCourseId]
  );

  const activeYear = useMemo(
    () =>
      activeCourse.years.find((y) => y.yearId === selectedYearId) ||
      activeCourse.years[0],
    [activeCourse, selectedYearId]
  );

  const activeSemester = useMemo(
    () =>
      activeYear.semesters.find((s) => s.semesterId === selectedSemesterId) ||
      activeYear.semesters[0],
    [activeYear, selectedSemesterId]
  );

  const visibleSubjects = useMemo(() => {
    if (categoryFilter === 'ALL') return activeSemester.subjects;
    return activeSemester.subjects.filter((s) => s.category === categoryFilter);
  }, [activeSemester, categoryFilter]);

  const handleCourseSwitch = (nextCourseId: CourseId) => {
    setSelectedCourseId(nextCourseId);
    const nextCourse = AKTU_COMPLETE_CATALOG.find(
      (c) => c.courseId === nextCourseId
    );
    const firstYear = nextCourse?.years[0];
    const firstSem = firstYear?.semesters[0];
    if (firstYear) setSelectedYearId(firstYear.yearId);
    if (firstSem) setSelectedSemesterId(firstSem.semesterId);
    setCategoryFilter('ALL');
  };

  const handleYearSwitch = (nextYearId: string) => {
    setSelectedYearId(nextYearId);
    const nextYear = activeCourse.years.find((y) => y.yearId === nextYearId);
    const firstSem = nextYear?.semesters[0];
    if (firstSem) setSelectedSemesterId(firstSem.semesterId);
    setCategoryFilter('ALL');
  };

  return (
    <div className="space-y-6 text-left">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          AKTU Academic Curriculum Catalogue
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Browse verified and mapped AKTU subjects across BCA, B.Tech CSE, and
          B.Tech CSE (AI &amp; ML).
        </p>

        {/* Course Selector Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {AKTU_COMPLETE_CATALOG.map((course) => (
            <button
              key={course.courseId}
              type="button"
              onClick={() => handleCourseSwitch(course.courseId)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedCourseId === course.courseId
                  ? 'border-purple-600 bg-purple-50 text-purple-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {course.shortName} ({course.duration})
            </button>
          ))}
        </div>

        {/* Year, Semester, Category Filters */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select
            value={activeYear.yearId}
            onChange={(e) => handleYearSwitch(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            {activeCourse.years.map((y) => (
              <option key={y.yearId} value={y.yearId}>
                {y.yearLabel}
              </option>
            ))}
          </select>

          <select
            value={activeSemester.semesterId}
            onChange={(e) => setSelectedSemesterId(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            {activeYear.semesters.map((s) => (
              <option key={s.semesterId} value={s.semesterId}>
                {s.semesterLabel}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as 'ALL' | SubjectCategory)
            }
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="ALL">All Categories ({activeSemester.subjects.length})</option>
            <option value="Core Subject">Core Subject</option>
            <option value="Departmental Elective">Departmental Elective</option>
            <option value="Practical / Lab Subject">Practical / Lab Subject</option>
            <option value="Mandatory / Non-Credit Subject">
              Mandatory / Non-Credit Subject
            </option>
            <option value="Project / Internship / Training">
              Project / Internship / Training
            </option>
            <option value="Audit / Activity-Based Subject">
              Audit / Activity-Based Subject
            </option>
          </select>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleSubjects.map((item) => (
          <div
            key={`${item.code}-${item.name}`}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-800">
                      {item.code}
                    </span>
                    <span className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 text-[11px] font-medium text-purple-700">
                      {item.category}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-sm font-semibold text-slate-900">
                    {item.name}
                  </h2>
                  {item.electiveGroup && (
                    <p className="mt-0.5 text-xs font-medium text-purple-700">
                      Basket: {item.electiveGroup}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Layers className="h-3.5 w-3.5 text-slate-400" />
                {item.scheme}
              </span>

              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  item.verificationStatus === 'Verified'
                    ? 'text-emerald-700'
                    : item.verificationStatus === 'Partially Verified'
                      ? 'text-purple-700'
                      : 'text-amber-700'
                }`}
              >
                {item.verificationStatus === 'Verified' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" />
                )}
                {item.verificationStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};