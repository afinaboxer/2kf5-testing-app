import { BrowserRouter, Route, Routes, Navigate } from 'react-router';
import { AppLayout } from './components/AppLayout';
import { AdminLayout } from './components/AdminLayout';
import { ProtectedRoutes } from './components/ProtectedRoutes'; // Импортируем защиту
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';
import { TestPage, TestsPage } from './pages/TestsPage';
import { ResultPage } from './pages/ResultPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LoginPage } from './pages/LoginPage';

export function App() {
  
  const isAuth = true; 
  const isChecking = false;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route 
          element={
            <ProtectedRoutes isAuth={isAuth} isChecking={isChecking} />
          }
        >
          <Route path="/student" element={<AppLayout />}> 
            <Route index element={<ProfilePage />} />
            <Route path="tests" element={<TestsPage />} />
            <Route path="tests/:id" element={<TestPage />} />
            <Route path="tests/:testId/result" element={<ResultPage />} />
            <Route path="stats" element={<h3>Страница статистики</h3>} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route 
          element={
            <ProtectedRoutes isAuth={isAuth} isChecking={isChecking} />
          }
        >
          <Route path="/admin" element={<AdminLayout />}> 
            <Route index element={<AdminMainPage />} />
            <Route path="tests" element={<AdminTestsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/student" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;