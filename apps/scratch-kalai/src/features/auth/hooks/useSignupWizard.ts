'use client';

import { create } from 'zustand';
import type { StepOneData, StepTwoData } from '@features/auth/schemas/signup.schema';
import { splitFullName } from '@features/auth/schemas/signup.schema';
import type { SignupPayload } from '@features/auth/types/auth.types';
import { TERMS_VERSION } from '@features/auth/constants/auth.constants';

interface SignupWizardState {
  // Step 1 data
  fullName: string;
  email: string;
  companyName: string;
  phoneCountryCode: string;
  phoneNumber: string;

  // Step 2 data
  password: string;
  confirmPassword: string;

  // Wizard metadata
  completedSteps: Set<1 | 2 | 3>;
  currentStep: 1 | 2 | 3;

  // Actions
  setStepOneData: (data: StepOneData) => void;
  setStepTwoData: (data: StepTwoData) => void;
  markStepCompleted: (step: 1 | 2 | 3) => void;
  setCurrentStep: (step: 1 | 2 | 3) => void;
  getSignupPayload: () => SignupPayload;
  reset: () => void;
}

const initialState = {
  fullName: '',
  email: '',
  companyName: '',
  phoneCountryCode: '+1',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  completedSteps: new Set<1 | 2 | 3>(),
  currentStep: 1 as const,
};

export const useSignupWizard = create<SignupWizardState>((set, get) => ({
  ...initialState,

  setStepOneData: (data) =>
    set({
      fullName: data.fullName,
      email: data.email,
      companyName: data.companyName,
      phoneCountryCode: data.phoneCountryCode ?? '+1',
      phoneNumber: data.phoneNumber ?? '',
    }),

  setStepTwoData: (data) =>
    set({
      password: data.password,
      confirmPassword: data.confirmPassword,
    }),

  markStepCompleted: (step) =>
    set((state) => {
      const next = new Set(state.completedSteps);
      next.add(step);
      return { completedSteps: next };
    }),

  setCurrentStep: (step) => set({ currentStep: step }),

  getSignupPayload: () => {
    const state = get();
    const { firstName, lastName } = splitFullName(state.fullName);
    const mobileNo = state.phoneNumber
      ? `${state.phoneCountryCode}${state.phoneNumber}`
      : undefined;

    return {
      firstName,
      lastName,
      email: state.email,
      companyName: state.companyName,
      mobileNo,
      password: state.password,
      termsVersion: TERMS_VERSION,
    };
  },

  reset: () => set({ ...initialState, completedSteps: new Set<1 | 2 | 3>() }),
}));
