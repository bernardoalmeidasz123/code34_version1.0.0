export interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string; // Emoji or icon name
}

export interface Exercise {
  id: string;
  course_id: string;
  title: string;
  description: string;
  objective: string;
  example_in?: string;
  example_out?: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  order_number: number;
}

export interface Purchase {
  id: string;
  user_id: string;
  course_id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  proof_path: string; // Simulated file path
  created_at: string;
}

export interface UserCourse {
  user_id: string;
  course_id: string;
  unlocked_at: string;
}

export interface ExerciseProgress {
  user_id: string;
  exercise_id: string;
  completed: boolean;
  completed_at: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface UserBadge {
  user_id: string;
  badge_id: string;
  earned_at: string;
}

// App Navigation State
export type Screen = 
  | 'SPLASH' 
  | 'LOGIN' 
  | 'REGISTER' 
  | 'HOME' 
  | 'COURSE_DETAIL' 
  | 'EXERCISE_DETAIL' 
  | 'PURCHASE' 
  | 'ADMIN_PANEL'
  | 'PROFILE';

export const ADMIN_EMAIL = "bernardoalmeida01031981@gmail.com";
export const PIX_KEY = "00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-4266141740005204000053039865802BR5913Code34 Ensino6008Sao Paulo62070503***6304E2CA";