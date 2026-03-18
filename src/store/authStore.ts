import { create } from 'zustand';
import * as authService from '../services/authService';
import { getAuthErrorMessage } from '../utils/firebaseErrors';
import type { AuthState } from '../types';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  initialize: () => {
    const unsubscribe = authService.onAuthChange((user) => {
      set({
        user,
        isAuthenticated: !!user,
        isLoading: false,
      });
    });
    return unsubscribe;
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      await authService.login(email, password);
      // onAuthChange listener will update user state
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || '';
      set({
        error: getAuthErrorMessage(code),
        isLoading: false,
      });
    }
  },

  logout: async () => {
    await authService.logout();
    // onAuthChange listener will clear user state
  },

  clearError: () => set({ error: null }),
}));
