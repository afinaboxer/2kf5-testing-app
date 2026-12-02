import { Link, useParams, useNavigate } from 'react-router';
import { PageTitle } from '../components/PageTitle';
import styled from '@emotion/styled';

const ResultContainer = styled.section`
  background-color: #fff;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  max-width: 500px;
  margin-top: 20px;
`;

const ScoreBox = styled.div`
  background-color: #e8f8f5; /* Светло-зеленый фон */
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  margin: 20px 0;
  border: 1px solid #d1f2eb;
`;

const ScoreLabel = styled.p`
  color: #27ae60;
  font-size: 16px;
  margin-bottom: 10px;
`;

const ScoreValue = styled.h2`
  color: #27ae60;
  font-size: 48px;
  margin: 0;
  font-weight: bold;
`;

const BackButton = styled.button`
  padding: 10px 20px;
  background-color: #0e73f6;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  &:hover { background-color: #0b5ed7; }
`;

export function ResultPage() {
  const { testId } = useParams();
  const navigate = useNavigate();

function handleBackToTests() {
    navigate('/student/tests', { replace: true });
  }

  return (
    <section>
      <Link to="/student/tests" style={{ color: '#0e73f6', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Назад к тестированиям
      </Link>

      <PageTitle>Тестирование №{testId}</PageTitle>
      <p style={{ color: '#666' }}>Описание тестирования длинный текст...</p>

      <ResultContainer>
        <ScoreBox>
          <ScoreLabel>Баллы последней попытки</ScoreLabel>
          <ScoreValue>6/10</ScoreValue>
        </ScoreBox>

      </ResultContainer>
    </section>
  );
}