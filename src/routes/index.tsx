import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoadingSpinner } from '@/components/LoadingSpinner';

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const SessionsPage = lazy(
  () => import('@/features/sessions/pages/SessionsPage'),
);
const AddSessionPage = lazy(
  () => import('@/features/sessions/pages/AddSessionPage'),
);
const SessionPage = lazy(
  () => import('@/features/sessions/pages/SessionPage'),
);
const AddClassPage = lazy(
  () => import('@/features/classes/pages/AddClassPage'),
);
const ClassDetailPage = lazy(
  () => import('@/features/classes/pages/ClassDetailPage'),
);
const SubjectsPage = lazy(
  () => import('@/features/subjects/pages/SubjectsPage'),
);
const AddSubjectPage = lazy(
  () => import('@/features/subjects/pages/AddSubjectPage'),
);
const SubjectPage = lazy(
  () => import('@/features/subjects/pages/SubjectPage'),
);
const TeachersPage = lazy(
  () => import('@/features/teachers/pages/TeachersPage'),
);
const AddTeacherPage = lazy(
  () => import('@/features/teachers/pages/AddTeacherPage'),
);
const TeacherPage = lazy(
  () => import('@/features/teachers/pages/TeacherPage'),
);
const GroupPage = lazy(() => import('@/features/group/pages/GroupPage'));
const AdminPage = lazy(() => import('@/features/admin/pages/AdminPage'));

export function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Navigate to="/sessions" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/:token" element={<RegisterPage />} />
        <Route path="/sessions" element={<SessionsPage />} />
        <Route path="/sessions/new" element={<AddSessionPage />} />
        <Route path="/sessions/:id" element={<SessionPage />} />
        <Route
          path="/sessions/:id/classes/new"
          element={<AddClassPage />}
        />
        <Route path="/classes/:id" element={<ClassDetailPage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/subjects/new" element={<AddSubjectPage />} />
        <Route path="/subjects/:id" element={<SubjectPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/teachers/new" element={<AddTeacherPage />} />
        <Route path="/teachers/:id" element={<TeacherPage />} />
        <Route path="/group" element={<GroupPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/sessions" replace />} />
      </Routes>
    </Suspense>
  );
}
