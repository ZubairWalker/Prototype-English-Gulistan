
export type AppView = 'login' | 'register' | 'home';

export interface User {
  username: string;
  email: string;
}

export interface Course {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  title: string;
  description: string;
  image: string;
  lessons: number;
  students: number;
}
