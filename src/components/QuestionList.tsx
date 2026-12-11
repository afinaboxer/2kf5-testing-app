import type { Question } from "../data/testRun";
import { QuestionCard } from "./testRun/QuestionCard";


export function QuestionList({ questions }: { questions: Question[] }) {
  return (
    <div>
      {questions.map((q, index) => (
        <QuestionCard key={q.id} question={q} index={index} />
      ))}
    </div>
  );
}