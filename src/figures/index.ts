import type { Figure } from '../types';

// Every .ts file in this folder (except this one and files starting with "_") is a playable figure.
const modules = import.meta.glob<{ default: Figure }>(['./*.ts', '!./index.ts', '!./_*.ts'], { eager: true });

export const figures: Figure[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);
