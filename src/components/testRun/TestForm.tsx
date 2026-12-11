import styled from '@emotion/styled';
import type { Question } from '../../data/testRun';
const FormContainer = styled.div`
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
`;

export function TestForm({ questions }: { questions: Question[] }) {
  return (
    <FormContainer>
      <QuestionList questions={questions} />
    </FormContainer>
  );
}