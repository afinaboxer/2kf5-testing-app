import styled from '@emotion/styled';
import { useTheme } from '../context/ThemeContext';

const StyledTitle = styled.h2<{ isDark: boolean }>`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
  color: ${({ isDark }) => (isDark ? '#ffffff' : '#111318')};
  transition: color 0.3s;
`;

export function PageTitle({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return <StyledTitle isDark={isDark}>{children}</StyledTitle>;
}