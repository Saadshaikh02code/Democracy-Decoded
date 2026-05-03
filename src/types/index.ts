export interface Profile {
  id: string;
  email: string;
  full_name: string;
  readiness_score: number;
  quiz_answers: Record<string, number>;
  checklist_progress: Record<string, boolean>;
  badges: Badge[];
  journey_step: number;
  created_at: string;
  updated_at: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned_at: string;
}

export interface ChatMessage {
  id?: string;
  user_id?: string;
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  phase: 'pre-election' | 'campaign' | 'voting' | 'results';
  icon: string;
  detail: string;
}

export interface MythFact {
  id: string;
  myth: string;
  fact: string;
  category: string;
  source: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'registration' | 'documents' | 'knowledge' | 'logistics';
  priority: 'high' | 'medium' | 'low';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface CivicStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface AnalyticsEvent {
  event_type: string;
  event_data?: Record<string, unknown>;
  page_path?: string;
}
