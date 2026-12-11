import { expect, test } from "bun:test";
import { isCurrentScholarship } from "../src/lib/scholarshipListings";

test("the finder only includes active, unexpired listings with secure application links", () => {
  const today = "2026-12-10";

  expect(isCurrentScholarship({ deadline: "2026-12-18", application_url: "https://waawfoundation.org/scholarship/", is_active: true }, today)).toBe(true);
  expect(isCurrentScholarship({ deadline: "2026-12-09", application_url: "https://example.org/apply", is_active: true }, today)).toBe(false);
  expect(isCurrentScholarship({ deadline: "2026-12-18", application_url: "#", is_active: true }, today)).toBe(false);
  expect(isCurrentScholarship({ deadline: "2026-12-18", application_url: "https://example.org/apply", is_active: false }, today)).toBe(false);
});