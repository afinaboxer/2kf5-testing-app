export type Question = {
  id: number;
  type: 'single' | 'multiple' | 'text';
  points: number;
  title: string;
  description?: string; 
};

export const testRunQuestions: Question[] = [
  {
    id: 1,
    type: 'multiple',
    points: 0,
    title: 'Что такое визуальный баланс?',
    description: 'Обратите внимание, что речь идет про визуальный баланс в рамках UX/UI дизайна',
  },
  {
    id: 2,
    type: 'text',
    points: 1,
    title: 'Опишите, как вы понимаете UX/UI дизайн.',
    description: 'Дайте развернутый ответ своими словами',
  },
  {
    id: 3,
    type: 'single',
    points: 1,
    title: 'Что такое React?',
    description: 'Выберите один правильный вариант',
  },
  {
    id: 4,
    type: 'multiple',
    points: 1,
    title: 'Какие методы жизненного цикла вы знаете?',
  }
];