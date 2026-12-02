export type Role = 'student' | 'admin';

export type AuthUser = {
  id: string;
  name: string;
  role: Role;
};