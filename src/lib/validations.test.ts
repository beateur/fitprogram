import { describe, it, expect } from "vitest";
import {
  loginSchema,
  signupSchema,
  generateProgramSchema,
  profileSchema,
} from "@/lib/validations";

describe("Validation Schemas", () => {
  describe("loginSchema", () => {
    it("should validate correct login data", () => {
      const validData = {
        email: "test@example.com",
        password: "password123",
      };

      const result = loginSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const invalidData = {
        email: "invalid-email",
        password: "password123",
      };

      const result = loginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it("should reject short password", () => {
      const invalidData = {
        email: "test@example.com",
        password: "12345",
      };

      const result = loginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe("signupSchema", () => {
    it("should validate correct signup data", () => {
      const validData = {
        email: "test@example.com",
        password: "password123",
        confirmPassword: "password123",
        fullName: "John Doe",
      };

      const result = signupSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject mismatched passwords", () => {
      const invalidData = {
        email: "test@example.com",
        password: "password123",
        confirmPassword: "different",
        fullName: "John Doe",
      };

      const result = signupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it("should reject short name", () => {
      const invalidData = {
        email: "test@example.com",
        password: "password123",
        confirmPassword: "password123",
        fullName: "J",
      };

      const result = signupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe("generateProgramSchema", () => {
    it("should validate correct program generation data", () => {
      const validData = {
        goal: "weight_loss",
        level: "beginner",
        durationWeeks: 4,
        sessionsPerWeek: 3,
        sessionDurationMinutes: 45,
        equipment: ["dumbbells", "barbell"],
      };

      const result = generateProgramSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject invalid goal", () => {
      const invalidData = {
        goal: "invalid_goal",
        level: "beginner",
        durationWeeks: 4,
        sessionsPerWeek: 3,
        sessionDurationMinutes: 45,
        equipment: [],
      };

      const result = generateProgramSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it("should reject invalid duration", () => {
      const invalidData = {
        goal: "weight_loss",
        level: "beginner",
        durationWeeks: 20, // Max is 12
        sessionsPerWeek: 3,
        sessionDurationMinutes: 45,
        equipment: [],
      };

      const result = generateProgramSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe("profileSchema", () => {
    it("should validate correct profile data", () => {
      const validData = {
        fullName: "John Doe",
        fitnessLevel: "intermediate",
      };

      const result = profileSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should allow minimal data with just name", () => {
      const validData = {
        fullName: "John Doe",
      };

      const result = profileSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject short name", () => {
      const invalidData = {
        fullName: "J",
      };

      const result = profileSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });
});
