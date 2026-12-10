import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { withMinDuration } from "@/lib/minDuration";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("withMinDuration", () => {
  it("wartet die Mindestdauer ab, auch wenn das Ergebnis sofort da ist", async () => {
    let done = false;
    const result = withMinDuration(Promise.resolve("Zitat"), 1000).then((value) => {
      done = true;
      return value;
    });

    await vi.advanceTimersByTimeAsync(999);
    expect(done).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    expect(done).toBe(true);
    await expect(result).resolves.toBe("Zitat");
  });

  it("wartet nicht länger als nötig, wenn das Ergebnis später kommt", async () => {
    const slow = new Promise<string>((resolve) => setTimeout(() => resolve("spät"), 1500));
    let done = false;
    const result = withMinDuration(slow, 1000).then((value) => {
      done = true;
      return value;
    });

    await vi.advanceTimersByTimeAsync(1499);
    expect(done).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe("spät");
  });

  it("gibt einen Fehler erst nach der Mindestdauer weiter", async () => {
    let failed = false;
    const result = withMinDuration(Promise.reject(new Error("API nicht erreichbar")), 1000).catch(
      (error: Error) => {
        failed = true;
        return error.message;
      },
    );

    await vi.advanceTimersByTimeAsync(999);
    expect(failed).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe("API nicht erreichbar");
  });
});
