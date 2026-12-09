import { Link } from 'react-router';
import { PageTitle } from '../components/PageTitle';
import styled from '@emotion/styled';
import { tests } from '../data/tests'; // ИМПОРТ НАШЕГО КРУТОГО МАССИВА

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
  width: 100%;
  max-width: 400px;

  &:hover {
    background-color: #ddd;
  }
`;

export function TestsPage() {
  return (
    <section>
      <PageTitle>Доступные тесты</PageTitle>
      <p>Выберите тест, чтобы начать.</p>
      
      <TestList>
        {tests.map((t) => (
          <li key={t.id}>
            <TestLink to={`/student/tests/${t.id}`}>
              {t.title}
            </TestLink>
          </li>
        ))}
      </TestList>
    </section>
  );
}