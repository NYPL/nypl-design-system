import { renderHook } from "@testing-library/react";
import { useId } from "react";

import { useSafeId } from "../useSafeId";
import * as utils from "../../utils/utils";

// `useSafeId` imports `useId` as a named ES module import, so it can't be
// spied on through the `React` object. Mock it at the module level instead,
// defaulting to the real implementation.
vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return { ...actual, useId: vi.fn(actual.useId) };
});

const sanitizeStringSpy = vi.spyOn(utils, "sanitizeString");

describe("useSafeId", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the provided id if passed", () => {
    const { result } = renderHook(() => useSafeId("custom-id"));
    expect(result.current).toBe("custom-id");
  });

  it("generates and sanitizes an id if it's not provided", () => {
    // Mock useId to return ":r3:"
    vi.mocked(useId).mockReturnValue(":r3:");

    const { result } = renderHook(() => useSafeId());

    // Make sure the internal function is called.
    expect(sanitizeStringSpy).toHaveBeenCalledWith(":r3:");
    // The end result should be sanitized.
    expect(result.current).toBe("-r3-");
  });
});
