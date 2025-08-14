export interface LoginRequest { email: string; password: string; }
export interface LoginResponse { token: string; }
export interface CreateTaskDto { title: string; description?: string; category?: 'Work'|'Personal'|'Other'; status?: 'todo'|'in-progress'|'done'; }
export interface UpdateTaskDto { title?: string; description?: string; category?: 'Work'|'Personal'|'Other'; status?: 'todo'|'in-progress'|'done'; }
