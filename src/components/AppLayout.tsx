import { Outlet, NavLink, useNavigate } from 'react-router';
import styled from '@emotion/styled';
import { TestIcon } from '../icons/TestIcon';
import { StatsIcon } from '../icons/StatsIcon';
import { ProfileIcon } from '../icons/ProfileIcon';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';


const LayoutWrapper = styled.div<{ isDark: boolean }>`
  display: flex;
  min-height: 100vh;
  background-color: ${({ isDark }) => (isDark ? '#1a1a1a' : '#fcfcfc')};
  color: ${({ isDark }) => (isDark ? '#ffffff' : '#111318')};
  transition: background-color 0.3s, color 0.3s;

  @media (max-width: 600px) { flex-direction: column; }
`;

const Aside = styled.aside<{ isDark: boolean }>`
  width: 250px;
  background-color: ${({ isDark }) => (isDark ? '#2d2d2d' : '#ffffff')};
  padding: 20px;
  border-right: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: background-color 0.3s, border-color 0.3s;

  @media (max-width: 600px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  }
`;

const MainContent = styled.main`
  flex: 1;
  padding: 40px;
`;

const Logo = styled.h2<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  font-size: 24px;
  font-weight: 700;
  font-style: italic;
  font-family: 'Arial Black', Impact, sans-serif;
  margin-bottom: 20px;
  letter-spacing: 1.5px;
`;

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
`;

const StyledNavLink = styled(NavLink)<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#ccc' : '#111318')};
  padding: 10px;
  border-radius: 10px;
  transition: all 0.2s ease 0s;
  text-decoration: none;
  font-weight: 500;

  &.active {
    color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
    background-color: ${({ isDark }) => (isDark ? '#1e3a5f' : '#e8f2ff')};
  }
  &:hover {
    background-color: ${({ isDark }) => (isDark ? '#3d3d3d' : '#f5faff')};
    color: ${({ isDark }) => (isDark ? '#fff' : '#69a9fc')};
  }
`;

const ThemeToggleButton = styled.button<{ isDark: boolean }>`
  margin-top: auto;
  padding: 10px;
  background-color: ${({ isDark }) => (isDark ? '#3d3d3d' : '#f4f4f4')};
  color: ${({ isDark }) => (isDark ? '#fff' : '#111')};
  border: 1px solid ${({ isDark }) => (isDark ? '#555' : '#ddd')};
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  margin-bottom: 10px;
  transition: 0.2s;

  &:hover { opacity: 0.8; }
`;

const LogoutButton = styled.button<{ isDark: boolean }>`
  padding: 10px;
  background-color: ${({ isDark }) => (isDark ? '#4a1c1c' : '#ffe6e6')};
  color: ${({ isDark }) => (isDark ? '#ff9999' : '#d32f2f')};
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: ${({ isDark }) => (isDark ? '#6b2424' : '#ffcccc')};
  }
`;


export function AppLayout() {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const isDark = theme === 'dark';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <LayoutWrapper isDark={isDark}>
      <Aside isDark={isDark}>
        <Logo isDark={isDark}>ПАЗЛ & [КОД]</Logo>
        
        <StyledNavLink to="/student/tests" isDark={isDark}>
          <Container><TestIcon /> Тестирования</Container>
        </StyledNavLink>

        <StyledNavLink to="/student/stats" isDark={isDark}>
          <Container><StatsIcon /> Статистика</Container>
        </StyledNavLink>

        <StyledNavLink to="/student/profile" isDark={isDark}>
          <Container><ProfileIcon /> Профиль</Container>
        </StyledNavLink>

        <ThemeToggleButton onClick={toggleTheme} isDark={isDark}>
          {isDark ? '☀️ Светлая тема' : '🌙 Темная тема'}
        </ThemeToggleButton>

        <LogoutButton onClick={handleLogout} isDark={isDark}>
          Выйти
        </LogoutButton>
      </Aside>

      <MainContent>
        <Outlet />
      </MainContent>
    </LayoutWrapper>
  );
}