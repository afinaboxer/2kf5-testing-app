export interface TestType {
    id: number;
    title: string;
    description: string;
    attempts: number;
    score: number;
    maxScore: number;
    time: number;
    branch: string;  // отрасль ПАЗЛ / КОД
    direction: string;
    course: string;
    tags: string;
    date: string;
    deadline: string;
}