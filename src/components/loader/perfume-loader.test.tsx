import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PerfumeLoader } from "./perfume-loader";

describe("PerfumeLoader", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders accessible loading status and unmounts after completion", async () => {
    render(<PerfumeLoader minDurationMs={400} />);

    expect(
      screen.getByRole("status", { name: "Loading twel:ve fragrance storefront" }),
    ).toBeTruthy();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(900);
    });

    expect(screen.queryByTestId("perfume-loader")).toBeNull();
  });

  it("completes quickly when prefers-reduced-motion is enabled", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );

    render(<PerfumeLoader minDurationMs={1200} />);
    expect(screen.getByTestId("perfume-loader")).toBeTruthy();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(250);
    });

    expect(screen.queryByTestId("perfume-loader")).toBeNull();
  });
});
