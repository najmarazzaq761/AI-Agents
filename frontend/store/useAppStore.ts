import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  userId: string;
  fullName: string;
  email: string;
}

interface WorkflowData {
  intent: Record<string, string>;
  provider_list: any[];
  selected: Record<string, any>;
  booking: Record<string, any>;
  follow_up: Record<string, any>;
  logs: any[];
  booking_id?: string;
}

interface AppState {
  user: User | null;
  token: string | null;
  workflowHistory: WorkflowData[];
  currentWorkflow: WorkflowData | null;

  setUser: (user: User, token: string) => void;
  logout: () => void;
  setCurrentWorkflow: (data: WorkflowData) => void;
  clearWorkflow: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      workflowHistory: [],
      currentWorkflow: null,

      setUser: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null, currentWorkflow: null }),
      setCurrentWorkflow: (data) =>
        set((state) => ({
          currentWorkflow: data,
          workflowHistory: [data, ...state.workflowHistory].slice(0, 20),
        })),
      clearWorkflow: () => set({ currentWorkflow: null }),
    }),
    {
      name: 'asba-store',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
