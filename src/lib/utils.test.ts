import { describe, it, expect } from "vitest";
import { cn, formatDate, formatDuration, formatCurrency } from "@/lib/utils";

describe("Utility Functions", () => {
  describe("cn (classNames)", () => {
    it("should merge class names", () => {
      const result = cn("foo", "bar");
      expect(result).toBe("foo bar");
    });

    it("should handle conditional classes", () => {
      const result = cn("base", true && "active", false && "hidden");
      expect(result).toBe("base active");
    });

    it("should handle Tailwind conflicts", () => {
      const result = cn("px-4", "px-8");
      expect(result).toBe("px-8");
    });

    it("should handle arrays", () => {
      const result = cn(["foo", "bar"]);
      expect(result).toBe("foo bar");
    });
  });

  describe("formatDate", () => {
    it("should format date correctly", () => {
      const date = new Date("2024-01-15T12:00:00Z");
      const result = formatDate(date);
      expect(result).toBeDefined();
      expect(typeof result).toBe("string");
    });

    it("should handle string date input", () => {
      const result = formatDate("2024-01-15");
      expect(result).toBeDefined();
    });
  });

  describe("formatDuration", () => {
    it("should format minutes only", () => {
      const result = formatDuration(45);
      expect(result).toBe("45 min");
    });

    it("should format hours and minutes", () => {
      const result = formatDuration(90);
      expect(result).toBe("1h 30min");
    });

    it("should format exact hours", () => {
      const result = formatDuration(60);
      expect(result).toBe("1h");
    });
  });

  describe("formatCurrency", () => {
    it("should format EUR correctly", () => {
      const result = formatCurrency(999, "EUR");
      expect(result).toContain("9,99");
      expect(result).toContain("€");
    });

    it("should format USD correctly", () => {
      const result = formatCurrency(999, "USD");
      expect(result).toContain("9.99");
      expect(result).toContain("$");
    });

    it("should handle zero amount", () => {
      const result = formatCurrency(0, "EUR");
      expect(result).toContain("0");
    });
  });
});
