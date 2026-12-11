import { Link } from 'react-router';
import styled from '@emotion/styled';
import { useTheme } from '../../context/ThemeContext';

const HeaderWrapper = styled.div`
  margin-bottom: 30px;
`;

const BackLink = styled(Link)<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  text-decoration: none;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 15px;
  font-weight: bold;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1<{ isDark: boolean }>`
  font-size: 28px;
  margin: 0 0 10px 0;
  color: ${({ isDark }) => (isDark ? '#fff' : '#111')};
`;

const Description = styled.p<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  font-size: 16px;
  margin: 0;
  line-height: 1.5;
`;

export function TestHeader({ id, title, description }: { id: string, title: string, description: string }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <HeaderWrapper>
      <BackLink to="/student/tests" isDark={isDark}>
        ← Вернуться к тестам
      </BackLink>
      <Title isDark={isDark}>Тестирование №{id}: {title}</Title>
      <Description isDark={isDark}>{description}</Description>
    </HeaderWrapper>
  );
}