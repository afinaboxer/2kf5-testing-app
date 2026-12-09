import { Link } from 'react-router';
import styled from '@emotion/styled';
import { useTheme } from '../context/ThemeContext';
import type { TestType } from '../types/test';

const CardWrapper = styled.div<{ isDark: boolean }>`
  border: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  border-radius: 10px;
  padding: 20px;
  background-color: ${({ isDark }) => (isDark ? '#2d2d2d' : '#fff')};
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  height: 100%;
`;

const Title = styled.h3<{ isDark: boolean }>`
  margin: 0;
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  font-size: 18px;
`;

const Description = styled.p<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  font-size: 14px;
  margin: 0;
  flex-grow: 1;
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
`;

const Tag = styled.span<{ isDark: boolean }>`
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  background-color: ${({ isDark }) => (isDark ? '#1e3a5f' : '#f4f9ff')};
`;

const InfoBox = styled.div<{ isGreen?: boolean; isDark: boolean }>`
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  background-color: ${({ isGreen, isDark }) => (isGreen ? (isDark ? '#1a3a2a' : '#e8f8f5') : (isDark ? '#3d3d3d' : '#fff'))};
  border: 1px solid ${({ isGreen, isDark }) => (isGreen ? (isDark ? '#2a5a3a' : '#d1f2eb') : (isDark ? '#555' : '#e0e0e0'))};
  flex: 1;
`;

const InfoLabel = styled.div<{ isDark: boolean }>`
  font-size: 12px;
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  margin-bottom: 5px;
`;

const InfoValue = styled.div<{ isGreen?: boolean; isDark: boolean }>`
  font-size: 20px;
  font-weight: bold;
  color: ${({ isGreen, isDark }) => (isGreen ? (isDark ? '#4ade80' : '#27ae60') : (isDark ? '#fff' : '#333'))};
`;

const Row = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled(Link)`
  display: inline-block;
  padding: 10px 16px;
  background-color: #0e73f6;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  margin-top: 10px;
  &:hover { background-color: #0b5ed7; }
`;

export function TestCard({ test }: { test: TestType }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const formatDeadline = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
  };

  return (
    <CardWrapper isDark={isDark}>
      <Title isDark={isDark}>{test.title}</Title>
      <Description isDark={isDark}>{test.description}</Description>

      <TagsRow>
        <Tag isDark={isDark}>{test.branch}</Tag>
        <Tag isDark={isDark}>{test.direction}</Tag>
        <Tag isDark={isDark}>Дедлайн: {formatDeadline(test.deadline)}</Tag>
        <Tag isDark={isDark}>{test.time} мин</Tag>
      </TagsRow>

      <Row>
        <InfoBox isGreen={test.status !== 'available'} isDark={isDark}>
          <InfoLabel isDark={isDark}>Баллы</InfoLabel>
          <InfoValue isGreen={test.status !== 'available'} isDark={isDark}>{test.score}/{test.maxScore}</InfoValue>
        </InfoBox>
        <InfoBox isDark={isDark}>
          <InfoLabel isDark={isDark}>Таймер</InfoLabel>
          <InfoValue isDark={isDark}>{test.status === 'available' ? '--:--' : '02:59'}</InfoValue>
        </InfoBox>
        <InfoBox isDark={isDark}>
          <InfoLabel isDark={isDark}>Попытки</InfoLabel>
          <InfoValue isDark={isDark}>{Math.max(0, 3 - test.attempts)}</InfoValue>
        </InfoBox>
      </Row>

      <ActionButton to={`/student/tests/${test.id}`}>
        {test.status === 'available' ? 'Пройти тест' : test.status === 'retake' ? 'Пройти заново' : 'Выполнено'}
      </ActionButton>
    </CardWrapper>
  );
}