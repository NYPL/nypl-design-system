import path from "node:path";
import react from "@vitejs/plugin-react";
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

export default defineConfig({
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
    exclude: ["**/node_modules/**", "**/dist/**", "**/lib/**", "reservoir/**"],
  },
});
