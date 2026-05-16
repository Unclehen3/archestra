import { describe, expect, it } from "vitest";
import {
  getActiveSiteAnnouncement,
  getMaintenanceModeMessage,
} from "./deployment-notices";

describe("deployment notices", () => {
  it("trims and returns maintenance mode messages", () => {
    expect(
      getMaintenanceModeMessage({
        maintenanceModeMessage: "  Planned database upgrade  ",
      }),
    ).toBe("Planned database upgrade");
  });

  it("ignores blank maintenance mode messages", () => {
    expect(
      getMaintenanceModeMessage({ maintenanceModeMessage: "   " }),
    ).toBeNull();
  });

  it("returns site announcements without an expiration", () => {
    expect(
      getActiveSiteAnnouncement({
        siteAnnouncementMarkdown: "  **Upgrade** tonight  ",
      }),
    ).toBe("**Upgrade** tonight");
  });

  it("returns unexpired site announcements", () => {
    expect(
      getActiveSiteAnnouncement(
        {
          siteAnnouncementMarkdown: "Maintenance starts soon",
          siteAnnouncementExpiresAt: "2026-05-17T00:00:00Z",
        },
        new Date("2026-05-16T12:00:00Z"),
      ),
    ).toBe("Maintenance starts soon");
  });

  it("hides expired site announcements", () => {
    expect(
      getActiveSiteAnnouncement(
        {
          siteAnnouncementMarkdown: "Maintenance is complete",
          siteAnnouncementExpiresAt: "2026-05-16T00:00:00Z",
        },
        new Date("2026-05-16T12:00:00Z"),
      ),
    ).toBeNull();
  });

  it("keeps announcements visible when expiration is invalid", () => {
    expect(
      getActiveSiteAnnouncement({
        siteAnnouncementMarkdown: "Check status page",
        siteAnnouncementExpiresAt: "not-a-date",
      }),
    ).toBe("Check status page");
  });
});
