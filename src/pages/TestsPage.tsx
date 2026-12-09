import { PageTitle } from '../components/PageTitle';
import styled from '@emotion/styled';
import { tests } from '../data/tests';
import { TestCard } from '../components/TestCard';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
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