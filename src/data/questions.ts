export type Question = {
  id: number;
  text: string;
  type: 'single' | 'multiple' | 'text';
  options?: string[];
  points: number;
};

export const mockQuestions: Question[] = [
  {
    id: 1,
    text: 'Что такое визуальный баланс?',
    type: 'multiple',
    points: 1,
    options: ['Вариант ответа 1', 'Вариант ответа 2', 'Вариант ответа 3', 'Вариант ответа 4'],
  },
  {
    id: 2,
    text: 'Опишите, как вы понимаете UX/UI дизайн.',
    type: 'text',
    points: 1,
  },
  {
    id: 3,
    text: 'Что такое React?',
    type: 'single',
    points: 1,
    options: ['Библиотека', 'Фреймворк', 'Язык программирования'],
  },
  {
    id: 4,
    text: 'Для чего нужен useState?',
    type: 'single',
    points: 1,
    options: ['Для хранения состояния', 'Для стилей', 'Для роутинга'],
  },
  {
    id: 5,
    text: 'Что такое JSX?',
    type: 'single',
    points: 1,
    options: ['Синтаксис', 'Компилятор', 'Библиотека'],
  },
  {
    id: 6,
    text: 'Какой хук отвечает за побочные эффекты?',
    type: 'single',
    points: 1,
    options: ['useEffect', 'useState', 'useContext'],
  },
  {
    id: 7,
    text: 'Что такое Context?',
    type: 'text',
    points: 1,
  },
  {
    id: 8,
    text: 'Для чего нужен React Router?',
    type: 'multiple',
    points: 1,
    options: ['Навигация', 'Маршрутизация', 'Стили', 'Переходы'],
  },
  {
    id: 9,
    text: 'Что такое props?',
    type: 'text',
    points: 1,
  },
  {
    id: 10,
    text: 'Какой командой запустить React-проект?',
    type: 'single',
    points: 1,
    options: ['npm run dev', 'npm start', 'npm build'],
  },
];