
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Progress } from './types';

interface AppState {
  progress: Progress;
  completeProject: (projectId: string, badgeId: string) => void;
  resetProgress: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      progress: {
        completedProjects: [],
        badges: []
      },
      completeProject: (projectId: string, badgeId: string) =>
        set((state) => ({
          progress: {
            completedProjects: state.progress.completedProjects.includes(projectId)
              ? state.progress.completedProjects
              : [...state.progress.completedProjects, projectId],
            badges: state.progress.badges.includes(badgeId)
              ? state.progress.badges
              : [...state.progress.badges, badgeId]
          }
        })),
      resetProgress: () =>
        set({
          progress: {
            completedProjects: [],
            badges: []
          }
        })
    }),
    {
      name: 'datalab-pro-storage'
    }
  )
);
