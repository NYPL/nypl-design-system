import path from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig, type Plugin } from "vitest/config";

const rootDir = import.meta.dirname;

/**
 * Replaces every imported `.svg` file with a tiny React component that
 * renders an empty `<svg>` with a `data-file-name` attribute. This mirrors
 * what `jest-transformer-svg` did under Jest so that existing snapshots and
 * tests that query by `data-file-name` keep working unchanged.
 * e.g. `icons/svg/action-check-circle.svg` -> `<svg data-file-name="SvgActionCheckCircle" />`
 */
const svgMockPlugin = (): Plugin => ({
  name: "nypl-svg-mock",
  enforce: "pre",
  load(id) {
    const [filePath] = id.split("?");
    if (!filePath.endsWith(".svg")) return null;
    const name = `svg-${path.basename(filePath, ".svg")}`
      .split(/\W+/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("");
    return `
import { createElement } from "react";
export default function ${name}(props) {
  return createElement("svg", { ...props, "data-file-name": "${name}" });
}
`;
  },
});

/**
 * Two Vitest projects:
 * - `unit`: component/unit tests in jsdom (`npm test`, `npm run test:ci`).
 * - `storybook`: renders every story in headless Chromium via
 *   `@storybook/addon-vitest`, runs its `play` function, and runs axe
 *   (`npm run test:storybook`). See `.storybook/preview.tsx` for a11y defaults.
 * More info: https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
 */
export default defineConfig({
  test: {
    projects: [
      {
        plugins: [svgMockPlugin(), react()],
        resolve: {
          alias: [
            {
              // Stub out static asset imports (images, fonts, media) in tests.
              find: /^.+\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$/,
              replacement: path.resolve(rootDir, "src/__tests__/fileMock.ts"),
            },
          ],
        },
        test: {
          name: "unit",
          environment: "jsdom",
          globals: true,
          clearMocks: true,
          testTimeout: 35000,
          setupFiles: ["./src/__tests__/setup.ts"],
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: [
            "**/node_modules/**",
            "**/dist/**",
            "**/lib/**",
            "reservoir/**",
          ],
        },
      },
      {
        plugins: [
          // Runs tests for the stories defined in `.storybook/main.ts`.
          storybookTest({ configDir: path.join(rootDir, ".storybook") }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
          setupFiles: [".storybook/vitest.setup.ts"],
        },
      },
    ],
  },
});
