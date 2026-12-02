import { useState, useEffect } from 'react';
import { Route, Routes, Navigate } from 'react-router';
import { AppLayout } from './components/AppLayout';
import { AdminLayout } from './components/AdminLayout';
import { ProtectedRoutes } from './components/ProtectedRoutes';
import { AdminMainPage, AdminTestsPage, AdminUsersPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';
import { TestPage, TestsPage } from './pages/TestsPage';
import { ResultPage } from './pages/ResultPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LoginPage } from './pages/LoginPage';
import type { AuthUser, Role } from './types';


export function App() {
  // Шаг 1: Состояние пользователя и проверки
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  // Шаг 1: Восстановление из localStorage при загрузке
  useEffect(() => {
    const savedUser = localStorage.getItem('authUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsChecking(false);
  }, []);

  // Шаг 2: Функция входа (с сохранением)
  const handleLogin = (role: Role, name: string) => {
    const newUser = { id: '1', name, role };
    setUser(newUser);
    localStorage.setItem('authUser', JSON.stringify(newUser));
  };

  // Шаг 2: Функция выхода (с очисткой)
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      
      {/* Защита для студента */}
      <Route 
        element={
          <ProtectedRoutes 
            isAuth={!!user}             // Проверяем, есть ли юзер
            isChecking={isChecking}     // Ждем, пока загрузится localStorage
            allowedRole="student"
            userRole={user?.role}       // Берем роль из юзера
          />
        }
      >
        <Route path="/student" element={<AppLayout onLogout={handleLogout} />}> 
          <Route index element={<ProfilePage />} />
          <Route path="tests" element={<TestsPage />} />
          <Route path="tests/:id" element={<TestPage />} />
          <Route path="tests/:testId/result" element={<ResultPage />} />
          <Route path="stats" element={<h3>Страница статистики</h3>} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Защита для админа */}
      <Route 
        element={
          <ProtectedRoutes 
            isAuth={!!user} 
            isChecking={isChecking} 
            allowedRole="admin"
            userRole={user?.role}
          />
        }
      >
        <Route path="/admin" element={<AdminLayout />}> 
          <Route index element={<AdminMainPage />} />
          <Route path="tests" element={<AdminTestsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;