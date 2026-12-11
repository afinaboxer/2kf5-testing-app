import styled from '@emotion/styled';
import { useTheme } from '../../context/ThemeContext';
import type { Question } from '../../data/testRun';


const Card = styled.div<{ isDark: boolean }>`
  border: 1px solid ${({ isDark }) => (isDark ? '#444' : '#e0e0e0')};
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  background-color: ${({ isDark }) => (isDark ? '#2d2d2d' : '#fff')};

  @media (max-width: 600px) {
    padding: 15px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #888;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;
`;

const QuestionTitle = styled.h4<{ isDark: boolean }>`
  margin: 0 0 10px 0;
  font-size: 18px;
  color: ${({ isDark }) => (isDark ? '#fff' : '#111')};
`;

const QuestionDescription = styled.p<{ isDark: boolean }>`
  color: ${({ isDark }) => (isDark ? '#aaa' : '#666')};
  font-size: 14px;
  margin: 0 0 15px 0;
  line-height: 1.5;
`;

const OptionRow = styled.div<{ isDark: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid ${({ isDark }) => (isDark ? '#555' : '#eee')};
  border-radius: 5px;
  margin-bottom: 8px;
  font-size: 14px;
  color: ${({ isDark }) => (isDark ? '#ccc' : '#333')};
  cursor: pointer;

  &:hover {
    background-color: ${({ isDark }) => (isDark ? '#3d3d3d' : '#f9f9f9')};
  }
`;

export function QuestionCard({ question, index }: { question: Question; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const typeLabel = {
    single: 'Один вариант',
    multiple: 'Несколько вариантов',
    text: 'Свой ответ'
  };

  return (
    <Card isDark={isDark}>
      <CardHeader>
        <span>№{index + 1}</span>
        <span>{typeLabel[question.type]}</span>
        <span>{question.points} балл(ов)</span>
      </CardHeader>
      <QuestionTitle isDark={isDark}>{question.title}</QuestionTitle>
      
      {question.description && (
        <QuestionDescription isDark={isDark}>
          {question.description}
        </QuestionDescription>
      )}

      {/* Визуальные заглушки для вариантов ответов (как на макете) */}
      {question.type === 'single' && (
        <>
          <OptionRow isDark={isDark}><input type="radio" name={`q-${question.id}`} /> Вариант ответа 1</OptionRow>
          <OptionRow isDark={isDark}><input type="radio" name={`q-${question.id}`} /> Вариант ответа 2</OptionRow>
          <OptionRow isDark={isDark}><input type="radio" name={`q-${question.id}`} /> Вариант ответа 3</OptionRow>
        </>
      )}

      {question.type === 'multiple' && (
        <>
          <OptionRow isDark={isDark}><input type="checkbox" /> Вариант ответа 1</OptionRow>
          <OptionRow isDark={isDark}><input type="checkbox" /> Вариант ответа 2</OptionRow>
          <OptionRow isDark={isDark}><input type="checkbox" /> Вариант ответа 3</OptionRow>
        </>
      )}

      {question.type === 'text' && (
        <OptionRow isDark={isDark} style={{ cursor: 'text' }}>
          <input type="text" placeholder="Введите ваш ответ..." style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', color: 'inherit' }} />
        </OptionRow>
      )}
    </Card>
  );
}