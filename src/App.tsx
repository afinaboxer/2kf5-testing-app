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
import { UsernameContext } from './context'; 
import type { AuthUser, Role } from './types';

export function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isChecking, setIsChecking] = useState(true);
  
  const [username, setUsername] = useState('user');

  useEffect(() => {
    const savedUser = localStorage.getItem('authUser');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setUsername(parsed.name); 
    }
    setIsChecking(false);
  }, []);

  const handleLogin = (role: Role, name: string) => {
    const newUser = { id: '1', name, role };
    setUser(newUser);
    setUsername(name);
    localStorage.setItem('authUser', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    setUsername('user');
    localStorage.removeItem('authUser');
  };

  return (
    <UsernameContext.Provider value={username}>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} setUsername={setUsername} />} />
        
        <Route 
          element={
            <ProtectedRoutes isAuth={!!user} isChecking={isChecking} allowedRole="student" userRole={user?.role} />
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

        <Route 
          element={
            <ProtectedRoutes isAuth={!!user} isChecking={isChecking} allowedRole="admin" userRole={user?.role} />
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
    </UsernameContext.Provider>
  );
}

export default App;