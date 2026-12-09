import { Route, Routes, Navigate } from 'react-router';
import { AdminLayout } from './components/AdminLayout';
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';
import { TestsPage } from './pages/TestsPage';
import { ResultPage } from './pages/ResultPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useAuth } from './context/AuthContext';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { TestPage } from './pages/TestPage';

export function App() {
  const { role } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<ProtectedRoute allowedRole="student" />}>
        <Route path="/student" element={<AppLayout />}> 
          <Route index element={<ProfilePage />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="tests/:id" element={<TestPage />} />
          <Route path="tests/:testId/result" element={<ResultPage />} />
          <Route path="stats" element={<h3>Страница статистики</h3>} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}> 
          <Route index element={<AdminMainPage />} />
          <Route path="tests" element={<AdminTestsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to={role ? `/${role}` : '/login'} replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;