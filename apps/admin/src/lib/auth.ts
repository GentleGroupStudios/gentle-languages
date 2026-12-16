import type { AuthResponse, Role, UserDto } from '@gentle/shared-types';
import { create } from 'zustand';

/** Access token lives in memory only; the refresh token is an httpOnly cookie the page cannot read. */
interface AuthState {
  accessToken: string | null;
  user: UserDto | null;
  set: (r: AuthResponse) => void;
  clear: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  set: (r) => set({ accessToken: r.accessToken, user: r.user }),
  clear: () => set({ accessToken: null, user: null }),
}));

export const STAFF: Role[] = ['ContentCreator', 'Translator', 'Reviewer', 'Administrator', 'SuperAdministrator'];
export const ADMINS: Role[] = ['Administrator', 'SuperAdministrator'];

export function hasRole(user: UserDto | null, roles: Role[]) {
  return !!user && user.roles.some((r) => roles.includes(r as Role));
}
export const isAdmin = (u: UserDto | null) => hasRole(u, ADMINS);
export const canEdit = (u: UserDto | null) => hasRole(u, ['ContentCreator', 'Translator', ...ADMINS]);
export const canCreate = (u: UserDto | null) => hasRole(u, ['ContentCreator', ...ADMINS]);
export const canReview = (u: UserDto | null) => hasRole(u, ['Reviewer', ...ADMINS]);
