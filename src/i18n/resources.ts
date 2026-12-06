import { en } from './locales/en';

export const resources = {
  en,
} as const;

export type AppLanguages = keyof typeof resources;
