export enum Category {
  ANXIETY = 'Anxiety',
  BURNOUT = 'Burnout',
  INSOMNIA = 'Insomnia',
  FOCUS = 'Focus',
  DEPRESSION = 'Depression',
  SOCIAL = 'Social',
  SELF_ESTEEM = 'Self-Esteem',
  GROWTH = 'Growth'
}

export enum Severity {
  LOW = 'low',      // "Sometimes" -> Prioritize Awareness/Reflection
  HIGH = 'high'     // "Every Day" -> Prioritize Action/Direct Intervention
}

export enum ContentType {
  REFLECTION = 'reflection',
  ACTIONABLE = 'actionable'
}

export interface CBTContent {
  id: string;
  text: string;
  source: string; // e.g., "Cognitive Restructuring"
  type: ContentType;
  challenge?: string;
}

export interface UserSymptom {
  category: Category;
  severity: Severity;
}

export interface UserState {
  hasOnboarded: boolean;
  symptoms: UserSymptom[]; 
  lastVisitDate: string | null;
  theme: 'light' | 'dark';
  notificationTime: string; // "HH:MM" format
  favorites: string[];
}