import { Link } from 'react-router';
import styled from '@emotion/styled';
import { useTheme } from '../context/ThemeContext';
import type { TestType } from '../types/test';

const CardWrapper = styled.div<{ isDark: boolean }>`
  position: relative;
  border: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  border-radius: 10px;
  padding: 20px 25px;
  background-color: ${({ isDark }) => (isDark ? '#2d2d2d' : '#fff')};
  display: flex;
  flex-direction: column;
  gap: 15px;
  overflow: hidden;
`;

const Title = styled.h3<{ isDark: boolean }>`
  margin: 0;
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  font-size: 18px;
  padding-right: 60px;
`;

const Description = styled.p<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  font-size: 14px;
  margin: 0;
  line-height: 1.5;
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span<{ isDark: boolean }>`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  border: 1px solid ${({ isDark }) => (isDark ? '#555' : '#ddd')};
  color: ${({ isDark }) => (isDark ? '#aaa' : '#555')};
`;

const InfoRow = styled.div`
  display: flex;
  gap: 15px;
  font-size: 13px;
  align-items: center;
`;

const DeadlineBadge = styled.span`
  background-color: #f39c12;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
  font-size: 12px;
`;

const TimeBadge = styled.span<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#69a9fc' : '#0e73f6')};
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
`;

const ActionRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
`;

const ActionButton = styled(Link)<{ status: string; isDark: boolean }>`
  padding: 8px 20px;
  border-radius: 5px;
  font-weight: bold;
  font-size: 14px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;

  background-color: ${({ status, isDark }) => {
    if (status === 'completed') return '#27ae60';
    if (status === 'retake') return isDark ? '#2d2d2d' : '#fff';
    return '#0e73f6';
  }};
  
  color: ${({ status, isDark }) => {
    if (status === 'completed') return '#fff';
    if (status === 'retake') return isDark ? '#fff' : '#555';
    return '#fff';
  }};

  border: 1px solid ${({ status, isDark }) => {
    if (status === 'completed') return '#27ae60';
    if (status === 'retake') return isDark ? '#555' : '#ddd';
    return '#0e73f6';
  }};
`;

const ScoreRibbon = styled.div`
  position: absolute;
  top: 0;
  right: 20px;
  background-color: #e3f2fd;
  color: #0e73f6;
  padding: 10px 15px 15px 15px;
  font-size: 18px;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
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
      {test.status !== 'available' && (
        <ScoreRibbon>{test.score}/{test.maxScore}</ScoreRibbon>
      )}

      <Title isDark={isDark}>Тестирование №{test.id}</Title>
      <Description isDark={isDark}>{test.description}</Description>

      <TagsRow>
        <Tag isDark={isDark}>{test.branch}</Tag>
        <Tag isDark={isDark}>{test.direction}</Tag>
        <Tag isDark={isDark}>2 курс</Tag>
        <Tag isDark={isDark}>Проверка знаний</Tag>
      </TagsRow>

      <InfoRow>
        <DeadlineBadge>{formatDeadline(test.deadline)}</DeadlineBadge>
        <TimeBadge isDark={isDark}>⏱ {test.time} минут</TimeBadge>
        {test.status === 'retake' && (
          <TimeBadge isDark={isDark}>↺ Можно пройти заново</TimeBadge>
        )}
      </InfoRow>

      <ActionRow>
        <ActionButton to={`/student/tests/${test.id}`} status={test.status} isDark={isDark}>
          {test.status === 'available' && 'Пройти'}
          {test.status === 'retake' && 'Пройти заново ↗'}
          {test.status === 'completed' && 'Выполнено ✓'}
        </ActionButton>
      </ActionRow>
    </CardWrapper>
  );
}