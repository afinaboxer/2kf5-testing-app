import { useParams } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { TestHeader } from '../components/testRun/TestHeader';
import { tests } from '../data/tests';
import { testRunQuestions } from '../data/testRun';
import { TestForm } from '../components/testRun/TestForm';

export function TestRunPage() {
  const { id } = useParams();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const currentTest = tests.find((t) => t.id === Number(id));

  if (!currentTest) {
    return <div style={{ color: isDark ? '#fff' : '#000', padding: '40px', fontSize: '24px' }}>Тест не найден</div>;
  }

  return (
    <section style={{ padding: '40px 20px' }}>
      <TestHeader 
        id={id || ''} 
        title={currentTest.title} 
        description={currentTest.description} 
      />
      <TestForm questions={testRunQuestions} />
    </section>
  );
}