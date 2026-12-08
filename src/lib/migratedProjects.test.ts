import { describe, expect, it } from "vitest";
import { MIGRATED_PROJECTS, migratedRedirectUrl } from "./migratedProjects";

const MORNING = "7ea73a6b-27d6-4dac-916b-2157a09a323d";
const MORNING_URL = "https://app.interw.com/apply/A5xdu766PR379xk1UTqwHEwpCLtIFeA1_VizgQloxVM";

describe("redirection des postes migrés", () => {
  it("couvre les 9 postes migrés", () => {
    expect(Object.keys(MIGRATED_PROJECTS)).toHaveLength(9);
  });
  it("redirige le lien public d'un poste migré", () => {
    expect(migratedRedirectUrl(MORNING)).toBe(MORNING_URL);
  });
  it("redirige un lien personnel dont l'entretien n'a pas commencé", () => {
    expect(migratedRedirectUrl(MORNING, "pending")).toBe(MORNING_URL);
    expect(migratedRedirectUrl(MORNING, "video_viewed")).toBe(MORNING_URL);
  });
  it("laisse terminer un entretien en cours", () => {
    expect(migratedRedirectUrl(MORNING, "in_progress")).toBeNull();
  });
  it("ne change rien pour un entretien terminé", () => {
    expect(migratedRedirectUrl(MORNING, "completed")).toBeNull();
  });
  it("ne touche à aucun autre poste", () => {
    expect(migratedRedirectUrl("00000000-0000-0000-0000-000000000000")).toBeNull();
    expect(migratedRedirectUrl(null)).toBeNull();
  });
});
