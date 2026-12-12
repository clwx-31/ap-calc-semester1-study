import type { ModuleId, PracticeBankProblem } from '../../types/study';
import { buildModule1Bank } from './module1Bank';
import { buildModule2Bank } from './module2Bank';
import { buildModule3Bank } from './module3Bank';
import { buildModule4Bank } from './module4Bank';
import { buildModule5Bank } from './module5Bank';
import { buildModule6Bank } from './module6Bank';

const cache: Partial<Record<ModuleId, PracticeBankProblem[]>> = {};

export function getPracticeBankForModule(moduleId: ModuleId): PracticeBankProblem[] {
  if (!cache[moduleId]) {
    switch (moduleId) {
      case 'module-1':
        cache[moduleId] = buildModule1Bank();
        break;
      case 'module-2':
        cache[moduleId] = buildModule2Bank();
        break;
      case 'module-3':
        cache[moduleId] = buildModule3Bank();
        break;
      case 'module-4':
        cache[moduleId] = buildModule4Bank();
        break;
      case 'module-5':
        cache[moduleId] = buildModule5Bank();
        break;
      case 'module-6':
        cache[moduleId] = buildModule6Bank();
        break;
    }
  }
  return cache[moduleId]!;
}

export function getAllPracticeBankProblems(): PracticeBankProblem[] {
  const ids: ModuleId[] = [
    'module-1',
    'module-2',
    'module-3',
    'module-4',
    'module-5',
    'module-6',
  ];
  return ids.flatMap((id) => getPracticeBankForModule(id));
}

export const MODULE_BANK_COUNTS: Record<ModuleId, number> = {
  'module-1': getPracticeBankForModule('module-1').length,
  'module-2': getPracticeBankForModule('module-2').length,
  'module-3': getPracticeBankForModule('module-3').length,
  'module-4': getPracticeBankForModule('module-4').length,
  'module-5': getPracticeBankForModule('module-5').length,
  'module-6': getPracticeBankForModule('module-6').length,
};

export const TOTAL_PRACTICE_BANK_COUNT = Object.values(MODULE_BANK_COUNTS).reduce(
  (sum, n) => sum + n,
  0,
);
