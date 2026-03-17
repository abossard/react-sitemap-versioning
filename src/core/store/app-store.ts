import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { UserRole } from '@core/sitemap/types';

interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  company: string;
}

interface UIState {
  sidebarCollapsed: boolean;
  currentVersionOverride: string | null;
}

interface AppState {
  user: User;
  setUser: (user: User) => void;
  setRole: (role: UserRole) => void;
  ui: UIState;
  toggleSidebar: () => void;
  setVersionOverride: (version: string | null) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        user: {
          id: 'u-001',
          name: 'Alex Müller',
          role: 'user' as UserRole,
          email: 'alex.mueller@industrio.com',
          company: 'Industrio Manufacturing AG',
        },
        setUser: (user) => set({ user }, false, 'setUser'),
        setRole: (role) =>
          set(
            (s) => ({ user: { ...s.user, role } }),
            false,
            'setRole',
          ),
        ui: { sidebarCollapsed: false, currentVersionOverride: null },
        toggleSidebar: () =>
          set(
            (s) => ({
              ui: { ...s.ui, sidebarCollapsed: !s.ui.sidebarCollapsed },
            }),
            false,
            'toggleSidebar',
          ),
        setVersionOverride: (version) =>
          set(
            (s) => ({
              ui: { ...s.ui, currentVersionOverride: version },
            }),
            false,
            'setVersionOverride',
          ),
      }),
      { name: 'industrio-app-store' },
    ),
    { name: 'IndustrioStore' },
  ),
);
