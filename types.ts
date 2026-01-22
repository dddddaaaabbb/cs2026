import { LucideIcon } from 'lucide-react';

export enum ModuleId {
  COMPUTING_SYSTEMS = 'computing_systems',
  ETHICS = 'ethics',
  DATA = 'data',
  AI = 'ai',
  PROGRAMMING = 'programming'
}

export interface SubTopic {
  title: string;
  content: string;
}

export interface CurriculumModule {
  id: ModuleId;
  title: string;
  subtitle: string;
  description: string;
  color: string;      // Tailwind text color class (e.g., text-blue-600)
  bgColor: string;    // Tailwind bg color class (e.g., bg-blue-50)
  borderColor: string;// Tailwind border color class
  hoverColor: string; // Tailwind hover bg class
  icon: LucideIcon;
  topics: SubTopic[];
  performanceTask?: string; // 수행평가 주제
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}