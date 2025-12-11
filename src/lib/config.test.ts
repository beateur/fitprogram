import { describe, it, expect } from "vitest";
import { siteConfig, dashboardNavLinks } from "@/lib/config";

describe("App Configuration", () => {
  describe("siteConfig", () => {
    it("should have required properties", () => {
      expect(siteConfig).toHaveProperty("name");
      expect(siteConfig).toHaveProperty("description");
      expect(siteConfig).toHaveProperty("url");
    });

    it("should have correct app name", () => {
      expect(siteConfig.name).toBe("FitProgram");
    });

    it("should have social media links", () => {
      expect(siteConfig.links).toBeDefined();
      expect(siteConfig.links).toHaveProperty("instagram");
      expect(siteConfig.links).toHaveProperty("youtube");
    });
  });

  describe("dashboardNavLinks", () => {
    it("should have navigation items", () => {
      expect(dashboardNavLinks).toBeInstanceOf(Array);
      expect(dashboardNavLinks.length).toBeGreaterThan(0);
    });

    it("all nav items should have required properties", () => {
      dashboardNavLinks.forEach((item) => {
        expect(item).toHaveProperty("label");
        expect(item).toHaveProperty("href");
        expect(item).toHaveProperty("icon");
      });
    });

    it("should include dashboard link", () => {
      const dashboardLink = dashboardNavLinks.find(
        (item) => item.href === "/dashboard"
      );
      expect(dashboardLink).toBeDefined();
    });

    it("should include programs link", () => {
      const programsLink = dashboardNavLinks.find(
        (item) => item.href === "/dashboard/programs"
      );
      expect(programsLink).toBeDefined();
    });

    it("should include history link", () => {
      const historyLink = dashboardNavLinks.find(
        (item) => item.href === "/dashboard/history"
      );
      expect(historyLink).toBeDefined();
    });

    it("should include profile link", () => {
      const profileLink = dashboardNavLinks.find(
        (item) => item.href === "/dashboard/profile"
      );
      expect(profileLink).toBeDefined();
    });
  });
});
