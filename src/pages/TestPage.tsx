import { Link, useParams } from 'react-router';
import { PageTitle } from '../components/PageTitle';

export function TestPage() {
  const { id } = useParams(); 

  return (
    <section>
      <Link to="/student/tests" style={{ color: '#0e73f6', textDecoration: 'none', marginBottom: '20px', display: 'inline-block', fontSize: '24px' }}>
        ←
      </Link>
      <PageTitle>Тестирование №{id}</PageTitle>
      <p style={{ color: '#666' }}>Описание тестирования...</p>
    </section>
  );
}