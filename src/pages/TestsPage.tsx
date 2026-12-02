import { Link, useParams, useNavigate } from 'react-router';
import { PageTitle } from '../components/PageTitle';
import styled from '@emotion/styled';

// --- СТИЛИ ДЛЯ СПИСКА ТЕСТОВ ---
const TestList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
`;

const TestLink = styled(Link)`
  display: inline-block;
  padding: 10px 15px;
  background-color: #f4f4f4;
  border-radius: 5px;
  color: #333;
  text-decoration: none;
  transition: 0.2s;
  width: 200px;

  &:hover {
    background-color: #ddd;
  }
`;

// --- СТИЛИ ДЛЯ СТРАНИЦЫ ТЕСТА ---
const TestHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
`;

const BackArrow = styled(Link)`
  color: #0e73f6;
  font-size: 28px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.2s;
  
  &:hover {
    color: #69a9fc;
  }
`;

const TestTitle = styled.h1`
  color: #0e73f6;
  font-size: 32px;
  margin: 0;
  font-weight: bold;
`;

const TestDescription = styled.p`
  color: #555;
  font-size: 16px;
  line-height: 1.6;
  margin-top: 20px;
  max-width: 800px;
`;

const FinishButton = styled.button`
  margin-top: 30px;
  padding: 12px 24px;
  background-color: #0e73f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #0b5ed7;
  }
`;


// --- КОМПОНЕНТ 1: СПИСОК ТЕСТОВ ---
export function TestsPage() {
  const tests = [
    { id: 1, name: 'JavaScript' },
    { id: 2, name: 'Python' },
    { id: 3, name: 'Java' },
    { id: 4, name: 'C#' },
    { id: 5, name: 'Go' },
    { id: 6, name: 'Rust' },
  ];

  return (
    <section>
      <PageTitle>Доступные тесты</PageTitle>
      <p>Выберите тест, чтобы начать.</p>
      
      <TestList>
        {tests.map((t) => (
          <li key={t.id}>
            <TestLink to={`/student/tests/${t.id}`}>{t.name}</TestLink>
          </li>
        ))}
      </TestList>
    </section>
  );
}

// --- КОМПОНЕНТ 2: СТРАНИЦА КОНКРЕТНОГО ТЕСТА ---
export function TestPage() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  function handleTestFinish() {
    navigate(`/student/tests/${id}/result`, { replace: true });
  }

  return (
    <section>
      <TestHeader>
        <BackArrow to="/student/tests">←</BackArrow>
        <TestTitle>Тестирование №{id}</TestTitle>
      </TestHeader>
      
      <TestDescription>
        Описание тестирования длинный текст
      </TestDescription>

      <FinishButton onClick={handleTestFinish}>Завершить тест</FinishButton>
    </section>
  );
}