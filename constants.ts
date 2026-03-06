
import { ProblemType } from './types';

export const problemTypeColors: Record<ProblemType, string> = {
  [ProblemType.Academic]: 'bg-blue-600',
  [ProblemType.Behavioral]: 'bg-indigo-600',
  [ProblemType.Social]: 'bg-sky-600',
  [ProblemType.Psychological]: 'bg-violet-600',
  [ProblemType.Facilities]: 'bg-slate-600',
  [ProblemType.Administrative]: 'bg-blue-800',
  [ProblemType.Suggestion]: 'bg-cyan-600',
  [ProblemType.Other]: 'bg-slate-400',
};

export const problemTypeBorderColors: Record<ProblemType, string> = {
  [ProblemType.Academic]: 'border-blue-600',
  [ProblemType.Behavioral]: 'border-indigo-600',
  [ProblemType.Social]: 'border-sky-600',
  [ProblemType.Psychological]: 'border-violet-600',
  [ProblemType.Facilities]: 'border-slate-600',
  [ProblemType.Administrative]: 'border-blue-800',
  [ProblemType.Suggestion]: 'border-cyan-600',
  [ProblemType.Other]: 'border-slate-400',
};

export const problemTypeRingColors: Record<ProblemType, string> = {
  [ProblemType.Academic]: 'focus:ring-blue-600',
  [ProblemType.Behavioral]: 'focus:ring-indigo-600',
  [ProblemType.Social]: 'focus:ring-sky-600',
  [ProblemType.Psychological]: 'focus:ring-violet-600',
  [ProblemType.Facilities]: 'focus:ring-slate-600',
  [ProblemType.Administrative]: 'focus:ring-blue-800',
  [ProblemType.Suggestion]: 'focus:ring-cyan-600',
  [ProblemType.Other]: 'focus:ring-slate-400',
};