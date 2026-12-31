import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    sortImports: {},
    sortPackageJson: { sortScripts: true },
  },

  lint: {
    categories: {
      correctness: "error",
      nursery: "warn",
      pedantic: "error",
      perf: "error",
      restriction: "error",
      style: "error",
      suspicious: "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    overrides: [
      {
        files: ["src/**/*.ts"],
        // Enum members reuse the exported numeric constants.
        rules: { "typescript/prefer-literal-enum-member": "off" },
      },
    ],
    plugins: ["eslint", "import", "node", "oxc", "typescript", "unicorn"],
    rules: {
      "import/group-exports": "off",
      "import/no-default-export": "off",
      "import/no-named-export": "off",
      "import/prefer-default-export": "off",
      "one-var": "off",
    },
  },

  pack: {
    entry: ["src/index.ts", "src/data/*.ts", "src/http.ts", "src/mass/*.ts", "src/time.ts"],
    exports: true,
  },

  staged: {
    "*": "vp check --fix",
  },
});
