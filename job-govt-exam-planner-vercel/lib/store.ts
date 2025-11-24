import { create } from 'zustand';
import { UserProfile, INITIAL_PROFILE } from './planner/types';

interface PlannerState {
    step: number;
    profile: UserProfile;
    setStep: (step: number) => void;
    updateProfile: (updates: Partial<UserProfile>) => void;
    reset: () => void;
}

export const usePlannerStore = create<PlannerState>((set) => ({
    step: 1,
    profile: INITIAL_PROFILE,
    setStep: (step) => set({ step }),
    updateProfile: (updates) =>
        set((state) => ({
            profile: { ...state.profile, ...updates },
        })),
    reset: () => set({ step: 1, profile: INITIAL_PROFILE }),
}));
