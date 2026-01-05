import { create } from 'zustand';

export const useAuth = create((set) => ({
  token: null,
  role: null,
  user: null,
  setAuth: (token, role, user) => set({ token, role, user }),
  logout: () => set({ token: null, role: null, user: null })
}));
