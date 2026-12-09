export type TestStatus = 'available' | 'retake' | 'completed';

export interface TestType {
  id: number;
  title: string;
  description: string;
  attempts: number;
  score: number;
  maxScore: number;
  time: number;
  duration?: string;
  branch: string;
  direction: string;
  course: string;
  tags: string;
  date: string;
  deadline: string;
  status: TestStatus; 
}