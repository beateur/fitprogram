import { describe, it, expect } from "vitest";
import { PLANS, getPlanFromPriceId } from "@/lib/stripe";

describe("Stripe Configuration", () => {
  describe("PLANS", () => {
    it("should have free plan with zero price", () => {
      expect(PLANS.free.monthlyPriceCents).toBe(0);
      expect(PLANS.free.yearlyPriceCents).toBe(0);
    });

    it("should have premium plan with correct pricing", () => {
      expect(PLANS.premium.monthlyPriceCents).toBe(999);
      expect(PLANS.premium.yearlyPriceCents).toBe(7999);
    });

    it("should have ultra plan with correct pricing", () => {
      expect(PLANS.ultra.monthlyPriceCents).toBe(1499);
      expect(PLANS.ultra.yearlyPriceCents).toBe(11900);
    });

    it("all plans should have required properties", () => {
      Object.values(PLANS).forEach((plan) => {
        expect(plan).toHaveProperty("name");
        expect(plan).toHaveProperty("code");
        expect(plan).toHaveProperty("monthlyPriceCents");
        expect(plan).toHaveProperty("yearlyPriceCents");
        expect(plan).toHaveProperty("features");
        expect(plan).toHaveProperty("limits");
      });
    });
  });

  describe("getPlanFromPriceId", () => {
    it("should return premium for premium price IDs", () => {
      // Skip if env vars not set
      if (PLANS.premium.priceIds.monthly) {
        const monthlyResult = getPlanFromPriceId(PLANS.premium.priceIds.monthly);
        expect(monthlyResult).toBe("premium");
      }
      if (PLANS.premium.priceIds.yearly) {
        const yearlyResult = getPlanFromPriceId(PLANS.premium.priceIds.yearly);
        expect(yearlyResult).toBe("premium");
      }
    });

    it("should return ultra for ultra price IDs", () => {
      // Skip if env vars not set
      if (PLANS.ultra.priceIds.monthly) {
        const monthlyResult = getPlanFromPriceId(PLANS.ultra.priceIds.monthly);
        expect(monthlyResult).toBe("ultra");
      }
      if (PLANS.ultra.priceIds.yearly) {
        const yearlyResult = getPlanFromPriceId(PLANS.ultra.priceIds.yearly);
        expect(yearlyResult).toBe("ultra");
      }
    });

    it("should return null for unknown price IDs", () => {
      const result = getPlanFromPriceId("unknown_price_id");
      expect(result).toBeNull();
    });

    it("should return null for empty price ID", () => {
      const result = getPlanFromPriceId("");
      expect(result).toBeNull();
    });
  });
});
