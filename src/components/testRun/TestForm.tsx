import styled from '@emotion/styled';
import { QuestionList } from './QuestionList';
import { Question } from '../../data/testRun';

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