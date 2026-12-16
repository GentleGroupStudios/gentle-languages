import type { AuthResponse, EnrollmentDto, MeDto, UserDto } from '@gentle/shared';
import { create } from 'zustand';

export type SessionStatus = 'booting' | 'signedOut' | 'signedIn';

interface SessionState {
  status: SessionStatus;
  user: UserDto | null;
  me: MeDto | null;
  /** signed in from cached data while the server could not be reached */
  offlineSession: boolean;
  /** last sign-out was caused by an expired/revoked session */
  expired: boolean;
  setAuth: (auth: AuthResponse | null, reason: 'signed_in' | 'refreshed' | 'expired' | 'signed_out') => void;
  setMe: (me: MeDto | null) => void;
  setBooted: (p: { status: SessionStatus; me?: MeDto | null; offline?: boolean }) => void;
}

export const useSession = create<SessionState>()((set, get) => ({
  status: 'booting',
  user: null,
  me: null,
  offlineSession: false,
  expired: false,
  setAuth: (auth, reason) => {
    if (auth) {
      set({ user: auth.user, offlineSession: false, expired: false, ...(get().status === 'booting' ? {} : { status: 'signedIn' as const }) });
    } else {
      const wasSignedIn = get().status === 'signedIn';
      set({ status: get().status === 'booting' ? 'booting' : 'signedOut', user: null, me: null, offlineSession: false, expired: reason === 'expired' && wasSignedIn });
    }
  },
  setMe: (me) => set(me ? { me, user: me.user } : { me: null }),
  setBooted: ({ status, me, offline }) => set({ status, me: me ?? null, user: me?.user ?? get().user, offlineSession: !!offline }),
}));

export function activeEnrollment(me: MeDto | null): EnrollmentDto | null {
  if (!me) return null;
  return me.enrollments.find((e) => e.id === me.activeEnrollmentId) ?? me.enrollments.find((e) => e.isActive) ?? me.enrollments[0] ?? null;
}

export const isPremium = (me: MeDto | null) => !!me?.entitlements.some((e) => e.key === 'premium' && e.active);
