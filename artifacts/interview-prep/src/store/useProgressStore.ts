import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface TopicProgress {
  theoryRead: boolean;
  quizDone: boolean;
  sandboxDone: boolean;
}

export interface ProgressState {
  completedTopics: string[];
  quizScores: Record<string, number>;
  xp: number;
  achievements: string[];
  sandboxAttempts: Record<string, number>;
  topicProgress: Record<string, TopicProgress>;
  
  markTheoryRead: (topicId: string) => void;
  submitQuiz: (topicId: string, score: number) => void;
  markSandboxDone: (topicId: string) => void;
  incrementSandboxAttempt: (topicId: string) => void;
  resetProgress: () => void;
  addXP: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  checkTopicCompletion: (topicId: string) => void;
  checkAchievements: () => void;
}

const initialState = {
  completedTopics: [],
  quizScores: {},
  xp: 0,
  achievements: [],
  sandboxAttempts: {},
  topicProgress: {},
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addXP: (amount) => set((state) => ({ xp: state.xp + amount })),

      unlockAchievement: (id) => set((state) => {
        if (!state.achievements.includes(id)) {
          return { achievements: [...state.achievements, id] };
        }
        return state;
      }),

      markTheoryRead: (topicId) => {
        const state = get();
        const progress = state.topicProgress[topicId] || { theoryRead: false, quizDone: false, sandboxDone: false };
        if (!progress.theoryRead) {
          set((s) => ({
            topicProgress: { ...s.topicProgress, [topicId]: { ...progress, theoryRead: true } },
          }));
          get().addXP(10);
          get().checkTopicCompletion(topicId);
        }
      },

      submitQuiz: (topicId, score) => {
        const state = get();
        const progress = state.topicProgress[topicId] || { theoryRead: false, quizDone: false, sandboxDone: false };
        const isFirstTime = !progress.quizDone;
        const currentBest = state.quizScores[topicId] || 0;
        
        set((s) => ({
          quizScores: { ...s.quizScores, [topicId]: Math.max(currentBest, score) },
          topicProgress: { ...s.topicProgress, [topicId]: { ...progress, quizDone: true } }
        }));

        if (isFirstTime) {
          get().addXP(25);
        }
        if (score === 100 && currentBest < 100) {
          get().addXP(50);
        }
        
        get().checkTopicCompletion(topicId);
        get().checkAchievements();
      },

      markSandboxDone: (topicId) => {
        const state = get();
        const progress = state.topicProgress[topicId] || { theoryRead: false, quizDone: false, sandboxDone: false };
        if (!progress.sandboxDone) {
          set((s) => ({
            topicProgress: { ...s.topicProgress, [topicId]: { ...progress, sandboxDone: true } },
          }));
          get().addXP(40);
          get().checkTopicCompletion(topicId);
        }
      },

      incrementSandboxAttempt: (topicId) => set((state) => ({
        sandboxAttempts: {
          ...state.sandboxAttempts,
          [topicId]: (state.sandboxAttempts[topicId] || 0) + 1
        }
      })),

      checkTopicCompletion: (topicId) => {
        const state = get();
        const progress = state.topicProgress[topicId];
        if (progress?.theoryRead && progress?.quizDone && progress?.sandboxDone && !state.completedTopics.includes(topicId)) {
          set((s) => ({
            completedTopics: [...s.completedTopics, topicId]
          }));
          get().addXP(75);
          get().checkAchievements();
        }
      },

      checkAchievements: () => {
        const state = get();
        
        if (state.completedTopics.length >= 1) get().unlockAchievement('first_topic');
        if (state.completedTopics.length >= 5) get().unlockAchievement('speed_learner');
        if (state.completedTopics.length >= 14) get().unlockAchievement('concurrent_expert');
        
        const perfectQuizzes = Object.values(state.quizScores).filter(score => score === 100).length;
        if (perfectQuizzes >= 3) get().unlockAchievement('quiz_master');
        
        if (state.xp >= 500) get().unlockAchievement('xp_500');
        if (state.xp >= 1000) get().unlockAchievement('xp_1000');
      },

      resetProgress: () => set(initialState),
    }),
    {
      name: "concurrent-academy-storage",
    }
  )
);
