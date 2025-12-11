import { z } from "zod";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

export const signupSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
  confirmPassword: z.string(),
  fullName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Email invalide"),
});

export const updatePasswordSchema = z.object({
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

// User profile schemas
export const userGoals = [
  "weight_loss",
  "muscle_gain",
  "fitness",
  "strength",
  "flexibility",
] as const;

export const userLevels = ["beginner", "intermediate", "advanced"] as const;

export const equipmentOptions = [
  "none",
  "dumbbells",
  "barbell",
  "resistance_bands",
  "pull_up_bar",
  "bench",
  "kettlebell",
  "gym_full",
] as const;

export const profileSchema = z.object({
  fullName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide").optional(),
  birthDate: z.string().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  heightCm: z.number().min(100).max(250).optional(),
  weightKg: z.number().min(30).max(300).optional(),
  fitnessLevel: z.enum(userLevels).optional(),
});

// Program generation schemas
export const generateProgramSchema = z.object({
  goal: z.enum(userGoals),
  level: z.enum(userLevels),
  equipment: z.array(z.string()),
  durationWeeks: z.number().min(4).max(12),
  sessionsPerWeek: z.number().min(2).max(6),
  sessionDurationMinutes: z.number().min(20).max(90),
  physicalConstraints: z.array(z.string()).optional(),
});

// Performance log schemas
export const feedbackTypes = ["too_easy", "ok", "too_hard", "pain"] as const;

export const performanceLogSchema = z.object({
  sessionExerciseId: z.string().uuid(),
  actualSets: z.number().min(0).max(20),
  actualReps: z.string(),
  actualWeightKg: z.number().min(0).max(500).optional(),
  feedback: z.enum(feedbackTypes),
  painLocation: z.string().optional(),
  notes: z.string().max(500).optional(),
});

// Exercise schemas
export const exerciseSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  description: z.string().optional(),
  instructions: z.string().optional(),
  muscleGroups: z.array(z.string()).min(1, "Sélectionnez au moins un groupe musculaire"),
  equipment: z.array(z.string()).optional(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  videoUrl: z.string().url().optional(),
  thumbnailUrl: z.string().url().optional(),
});

// Type exports
export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type GenerateProgramInput = z.infer<typeof generateProgramSchema>;
export type PerformanceLogInput = z.infer<typeof performanceLogSchema>;
export type ExerciseInput = z.infer<typeof exerciseSchema>;
