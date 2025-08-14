export interface Org {
  id: number;
  name: string;
  parentId?: number | null;
}

export interface UserDTO {
  id: number;
  email: string;
  role: 'Owner' | 'Admin' | 'Viewer';
  orgId: number;
}

export type Category = 'Work' | 'Personal' | 'Other';

export interface TaskDTO {
  id: number;
  title: string;
  description?: string;
  category?: Category;
  status: 'todo' | 'in-progress' | 'done';
  orgId: number;
  ownerId: number;
  createdAt: string;
  updatedAt: string;
}
