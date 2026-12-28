// Adds the `@testing-library/jest-dom` matchers, e.g. `toBeInTheDocument()`.
import "@testing-library/jest-dom/vitest";
import type * as JestDomMatchers from "@testing-library/jest-dom/matchers";
// Adds the `vitest-axe` matcher so every test file can call:
// expect(...).toHaveNoViolations();
// `vitest-axe/extend-expect` does not register the matcher in v0.1.0, so it
// is registered manually here.
import * as axeMatchers from "vitest-axe/matchers";
import type { AxeMatchers } from "vitest-axe/matchers";

expect.extend(axeMatchers);

// Type declarations for the matchers above. Both packages ship types that
// target older Vitest internals, so they are declared on `vitest` here.
type DomMatchers<T> = JestDomMatchers.TestingLibraryMatchers<any, T>;
declare module "vitest" {
  interface Assertion<T = any> extends AxeMatchers, DomMatchers<T> {}
  interface AsymmetricMatchersContaining
    extends AxeMatchers, DomMatchers<void> {}
}

// We expect an error to be thrown and we do catch, but it still gets
// logged and we don't want to see expected errors while we test.
vi.spyOn(global.console, "error").mockImplementation(() => vi.fn());
vi.spyOn(global.console, "warn").mockImplementation(() => vi.fn());

// Mock resize observer
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserver;

// jsdom doesn't implement the APIs below and logs "Not implemented" errors.
HTMLCanvasElement.prototype.getContext = vi.fn() as any;
window.scrollTo = vi.fn() as any;
document.addEventListener("submit", (e) => e.preventDefault());
// jsdom doesn't support the pseudo-element argument, so ignore it.
const originalGetComputedStyle = window.getComputedStyle.bind(window);
window.getComputedStyle = (elt: Element) => originalGetComputedStyle(elt);
