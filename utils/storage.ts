import { UserState } from "../types";

const STORAGE_KEY = 'cbt_micro_dose_state';

const defaultState: UserState = {
  hasOnboarded: false,
  symptoms: [],
  lastVisitDate: null,
  theme: 'light',
  notificationTime: '08:00',
  favorites: []
};

export const loadState = (): UserState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch (e) {
    return defaultState;
  }
};

export const saveState = (newState: Partial<UserState>) => {
  const current = loadState();
  const updated = { ...current, ...newState };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const resetState = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};