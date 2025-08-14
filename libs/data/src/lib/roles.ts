export type Role = 'Owner' | 'Admin' | 'Viewer';

export const ROLE_ORDER: Role[] = ['Viewer', 'Admin', 'Owner'];

export const PERMISSIONS = {
  'task:create': ['Admin', 'Owner'],
  'task:read': ['Viewer', 'Admin', 'Owner'],
  'task:update': ['Admin', 'Owner'],
  'task:delete': ['Admin', 'Owner'],
  'audit:read': ['Admin', 'Owner']
} as const;
