import { describe, expect, it } from "vitest";
import { PERFUMES } from "@/data/perfumes";
import { createFlaconPhysics, spawnMistBurst } from "./flacon-renderer";

describe("flacon-renderer physics", () => {
  it("initializes physics state respecting capped/uncapped status", () => {
    const capped = createFlaconPhysics(false);
    expect(capped.capLift).toBe(0);
    expect(capped.refillLevel).toBe(0.78);
    expect(capped.mistParticles).toHaveLength(0);

    const uncapped = createFlaconPhysics(true);
    expect(uncapped.capLift).toBe(1);
  });

  it("spawns 42 mist particles labeled with the active olfactory note", () => {
    const physics = createFlaconPhysics(true);
    spawnMistBurst(physics, PERFUMES[0], "heart");

    expect(physics.mistParticles).toHaveLength(42);
    expect(physics.sprayPulse).toBe(1);
    expect(physics.sloshVel).toBeGreaterThan(0);
    expect(physics.mistParticles[0].label).toBe("✦ Blue Cypress");
  });
});
