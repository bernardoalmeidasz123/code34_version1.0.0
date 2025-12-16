import { User, Course, Exercise, Purchase, ExerciseProgress, UserCourse, ADMIN_EMAIL, Badge, UserBadge } from '../types';
import { COURSES_DATA, generateExercises } from './dataGenerator';

const STORAGE_KEYS = {
  USERS: 'code34_users',
  PURCHASES: 'code34_purchases',
  USER_COURSES: 'code34_user_courses',
  PROGRESS: 'code34_progress',
  USER_BADGES: 'code34_user_badges',
  CURRENT_USER: 'code34_current_user',
  INIT: 'code34_initialized'
};

// Badges Definition
export const BADGES_DATA: Badge[] = [
  { id: 'badge_payment', name: 'Pagamento Aprovado', description: 'Teve o primeiro pagamento de curso aprovado', icon: '💳' },
  { id: 'badge_first_course', name: 'Primeiro Curso Concluído', description: 'Finalizou 100% de um curso', icon: '🏆' },
  { id: 'badge_js_master', name: 'Mestre em JavaScript', description: 'Concluiu o curso de JavaScript', icon: '⚡' },
  { id: 'badge_100_exercises', name: '100 Exercícios Resolvidos', description: 'Marca impressionante de 100 exercícios', icon: '💯' },
  { id: 'badge_daily', name: 'Desafio Diário Batido', description: 'Resolveu 5 exercícios (Meta Diária)', icon: '🔥' }
];

// Initialize DB with Exercises
let ALL_EXERCISES: Exercise[] = [];

const initDB = () => {
  if (typeof window === 'undefined') return;
  
  ALL_EXERCISES = generateExercises();
  
  // 1. Ensure Admin User Exists with SECURE PASSWORD
  let users: User[] = [];
  try {
    const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
    users = storedUsers ? JSON.parse(storedUsers) : [];
  } catch (e) {
    users = [];
  }

  const adminEmail = ADMIN_EMAIL;
  // Security: Enforce specific password for admin
  const secureAdminPass = btoa('Bs01032012'); 

  const adminIndex = users.findIndex(u => u.email === adminEmail);
  const adminUser: User = {
    id: adminIndex !== -1 ? users[adminIndex].id : 'sys_admin_secured',
    name: 'Bernardo Almeida',
    email: adminEmail,
    password_hash: secureAdminPass,
    created_at: adminIndex !== -1 ? users[adminIndex].created_at : new Date().toISOString()
  };

  if (adminIndex !== -1) {
    // Update existing admin to ensure password is correct
    users[adminIndex] = adminUser;
  } else {
    // Create admin if not exists
    users.push(adminUser);
  }
  
  // Save users immediately to secure the account
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

  // 2. Initialize other tables if first run
  if (!localStorage.getItem(STORAGE_KEYS.INIT)) {
    if (!localStorage.getItem(STORAGE_KEYS.PURCHASES)) localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify([]));
    if (!localStorage.getItem(STORAGE_KEYS.USER_COURSES)) localStorage.setItem(STORAGE_KEYS.USER_COURSES, JSON.stringify([]));
    if (!localStorage.getItem(STORAGE_KEYS.PROGRESS)) localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify([]));
    if (!localStorage.getItem(STORAGE_KEYS.USER_BADGES)) localStorage.setItem(STORAGE_KEYS.USER_BADGES, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.INIT, 'true');
  }
};

initDB();

export const DB = {
  // Users
  createUser: (name: string, email: string, password: string): User => {
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    if (users.find(u => u.email === email)) throw new Error("Email já cadastrado");
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password_hash: btoa(password), // Simple encoding for demo
      created_at: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return newUser;
  },

  loginUser: (email: string, password: string): User => {
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const user = users.find(u => u.email === email && u.password_hash === btoa(password));
    if (!user) throw new Error("Credenciais inválidas");
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  getAllUsers: (): User[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  },

  // Courses & Exercises
  getCourses: (): Course[] => COURSES_DATA,
  
  getCourseExercises: (courseId: string): Exercise[] => {
    return ALL_EXERCISES.filter(e => e.course_id === courseId).sort((a,b) => a.order_number - b.order_number);
  },

  getExercise: (id: string): Exercise | undefined => {
    return ALL_EXERCISES.find(e => e.id === id);
  },

  // Permissions
  hasAccessToCourse: (userId: string, courseId: string): boolean => {
    const currentUser = DB.getCurrentUser();
    // Admin Override
    if (currentUser?.email === ADMIN_EMAIL) return true;

    const userCourses: UserCourse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_COURSES) || '[]');
    return userCourses.some(uc => uc.user_id === userId && uc.course_id === courseId);
  },

  // Purchasing
  createPurchase: (userId: string, courseId: string, proofPath: string) => {
    const purchases: Purchase[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PURCHASES) || '[]');
    const newPurchase: Purchase = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: userId,
      course_id: courseId,
      status: 'PENDING',
      proof_path: proofPath,
      created_at: new Date().toISOString()
    };
    purchases.push(newPurchase);
    localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases));
  },

  getAllPurchases: (): Purchase[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PURCHASES) || '[]');
  },

  processPurchase: (purchaseId: string, status: 'APPROVED' | 'REJECTED') => {
    const purchases: Purchase[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PURCHASES) || '[]');
    const idx = purchases.findIndex(p => p.id === purchaseId);
    if (idx === -1) return;

    purchases[idx].status = status;
    localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases));

    if (status === 'APPROVED') {
      const purchase = purchases[idx];
      const userCourses: UserCourse[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_COURSES) || '[]');
      
      // Check if already exists
      if (!userCourses.find(uc => uc.user_id === purchase.user_id && uc.course_id === purchase.course_id)) {
        userCourses.push({
            user_id: purchase.user_id,
            course_id: purchase.course_id,
            unlocked_at: new Date().toISOString()
        });
        localStorage.setItem(STORAGE_KEYS.USER_COURSES, JSON.stringify(userCourses));
      }

      // Award Badge: Pagamento Aprovado
      DB.awardBadge(purchase.user_id, 'badge_payment');
    }
  },

  // Progress
  completeExercise: (userId: string, exerciseId: string) => {
    const progress: ExerciseProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');
    if (!progress.find(p => p.user_id === userId && p.exercise_id === exerciseId)) {
      progress.push({
        user_id: userId,
        exercise_id: exerciseId,
        completed: true,
        completed_at: new Date().toISOString()
      });
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
      
      // Check for Badges after completion
      DB.checkProgressBadges(userId, exerciseId);
    }
  },

  getCompletedExerciseIds: (userId: string): string[] => {
    const progress: ExerciseProgress[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS) || '[]');
    return progress.filter(p => p.user_id === userId && p.completed).map(p => p.exercise_id);
  },

  // Badges Logic
  getBadges: (): Badge[] => BADGES_DATA,
  
  getUserBadges: (userId: string): UserBadge[] => {
    const allBadges: UserBadge[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_BADGES) || '[]');
    return allBadges.filter(ub => ub.user_id === userId);
  },

  awardBadge: (userId: string, badgeId: string) => {
    const allBadges: UserBadge[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_BADGES) || '[]');
    const alreadyHas = allBadges.some(ub => ub.user_id === userId && ub.badge_id === badgeId);
    
    if (!alreadyHas) {
      allBadges.push({
        user_id: userId,
        badge_id: badgeId,
        earned_at: new Date().toISOString()
      });
      localStorage.setItem(STORAGE_KEYS.USER_BADGES, JSON.stringify(allBadges));
    }
  },

  checkProgressBadges: (userId: string, lastExerciseId: string) => {
    const completedIds = DB.getCompletedExerciseIds(userId);
    const count = completedIds.length;
    
    // 1. Badge: 100 Exercises
    if (count >= 100) DB.awardBadge(userId, 'badge_100_exercises');

    // 2. Badge: Desafio Diário (Simulated: 5 Exercises)
    if (count >= 5) DB.awardBadge(userId, 'badge_daily');

    // Find course of last exercise
    const exercise = ALL_EXERCISES.find(e => e.id === lastExerciseId);
    if (!exercise) return;

    // Check Course Completion
    const courseExercises = ALL_EXERCISES.filter(e => e.course_id === exercise.course_id);
    const completedInCourse = courseExercises.filter(e => completedIds.includes(e.id));
    
    if (completedInCourse.length === courseExercises.length) {
      // Course Finished!
      
      // 3. Badge: Mestre em JS
      if (exercise.course_id === 'c_js') {
        DB.awardBadge(userId, 'badge_js_master');
      }

      // 4. Badge: Primeiro Curso Concluído
      DB.awardBadge(userId, 'badge_first_course');
    }
  }
};