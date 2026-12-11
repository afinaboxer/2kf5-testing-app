import { Link, useParams } from 'react-router';
import styled from '@emotion/styled';
import { PageTitle } from '../components/PageTitle';
import { TestCard } from '../components/TestCard';
import { useTheme } from '../context/ThemeContext';
import { tests } from '../data/tests';
import { mockQuestions } from '../data/questions';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const TestHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
`;

const BackArrow = styled(Link)`
  color: #0e73f6;
  font-size: 28px;
  text-decoration: none;
  font-weight: bold;
  &:hover { color: #69a9fc; }
`;

const MetaRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;

const Tag = styled.span<{ isDark: boolean }>`
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 12px;
  background-color: ${({ isDark }) => (isDark ? '#3d3d3d' : '#f4f4f4')};
  color: ${({ isDark }) => (isDark ? '#ccc' : '#555')};
`;

const TopPanel = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
`;

const StatBox = styled.div<{ isDark: boolean; isGreen?: boolean }>`
  background-color: ${({ isGreen, isDark }) => (isGreen ? '#e8f8f5' : (isDark ? '#2d2d2d' : '#fff'))};
  border: 1px solid ${({ isGreen, isDark }) => (isGreen ? '#d1f2eb' : (isDark ? '#444' : '#e0e0e0'))};
  padding: 15px 30px;
  border-radius: 10px;
  text-align: center;
  min-width: 150px;
`;

const StatLabel = styled.div<{ isDark: boolean }>`
  font-size: 12px;
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  margin-bottom: 5px;
`;

const StatValue = styled.div<{ isDark: boolean; isGreen?: boolean }>`
  font-size: 28px;
  font-weight: bold;
  color: ${({ isGreen, isDark }) => (isGreen ? '#27ae60' : (isDark ? '#fff' : '#111'))};
`;

const ActionButton = styled.button`
  padding: 10px 20px;
  background-color: #0e73f6;
  color: white;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  &:hover { background-color: #0b5ed7; }
`;

const QuestionCard = styled.div<{ isDark: boolean }>`
  border: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  background-color: ${({ isDark }) => (isDark ? '#2d2d2d' : '#fff')};
`;

const QuestionText = styled.h4<{ isDark: boolean }>`
  margin: 0 0 15px 0;
  font-size: 18px;
  color: ${({ isDark }) => (isDark ? '#fff' : '#111')};
`;

const Option = styled.div<{ isDark: boolean }>`
  padding: 10px;
  border: 1px solid ${({ isDark }) => (isDark ? '#555' : '#ddd')};
  border-radius: 5px;
  margin-bottom: 8px;
  font-size: 14px;
  color: ${({ isDark }) => (isDark ? '#ccc' : '#333')};
`;

export function TestsPage() {
  return (
    <section>
      <PageTitle>Доступные тесты</PageTitle>
      <Grid>
        {tests.map((t) => (
          <TestCard key={t.id} test={t} />
        ))}
      </Grid>
    </section>
  );
}

export function TestPage() {
  const { id } = useParams();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const currentTest = tests.find((t) => t.id === Number(id));

  if (!currentTest) {
    return <PageTitle>Тест не найден</PageTitle>;
  }

  const isAlreadyTaken = currentTest.status === 'retake' || currentTest.status === 'completed';

  return (
    <section>
      <TestHeader>
        <BackArrow to="/student/tests">←</BackArrow>
        <PageTitle>Тестирование №{id}</PageTitle>
      </TestHeader>

      <MetaRow>
        <Tag isDark={isDark}>{currentTest.branch}</Tag>
        <Tag isDark={isDark}>{currentTest.direction}</Tag>
        <Tag isDark={isDark}>2 курс</Tag>
        <Tag isDark={isDark}>Проверка знаний</Tag>
        <Tag isDark={isDark}>{currentTest.time} минут</Tag>
      </MetaRow>

      {isAlreadyTaken ? (
        <>
          <TopPanel>
            <StatBox isGreen={true} isDark={isDark}>
              <StatLabel isDark={isDark}>Баллы последней попытки</StatLabel>
              <StatValue isGreen={true} isDark={isDark}>
                {currentTest.score}/{currentTest.maxScore}
              </StatValue>
            </StatBox>
            <StatBox isDark={isDark}>
              <StatLabel isDark={isDark}>Таймер</StatLabel>
              <StatValue isDark={isDark}>02:59</StatValue>
            </StatBox>
            <StatBox isDark={isDark}>
              <StatLabel isDark={isDark}>Осталось попыток</StatLabel>
              <StatValue isDark={isDark}>{Math.max(0, 3 - currentTest.attempts)}</StatValue>
            </StatBox>
          </TopPanel>

          <ActionButton>Пройти заново</ActionButton>
        </>
      ) : (
        <>
          {mockQuestions.map((q, index) => (
            <QuestionCard key={q.id} isDark={isDark}>
              <QuestionText isDark={isDark}>№{index + 1}. {q.text}</QuestionText>
              {q.options?.map((opt, i) => (
                <Option key={i} isDark={isDark}>{opt}</Option>
              ))}
            </QuestionCard>
          ))}
          <ActionButton>Завершить</ActionButton>
        </>
      )}
    </section>
  );
}