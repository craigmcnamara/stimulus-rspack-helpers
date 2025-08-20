
import resolve from "@rollup/plugin-node-resolve"
import typescript from "@rollup/plugin-typescript"
import { version } from "./package.json"

const year = new Date().getFullYear()
const banner = `/*\nStimulus Rspack Helpers ${version}\nCopyright © ${year} Basecamp, LLC\n */`

export default {
  input: "src/index.ts",
  output: [
    {
      name: "StimulusRspackHelpers",
      file: "dist/stimulus-rspack-helpers.umd.js",
      format: "umd",
      banner
    },
    {
      file: "dist/stimulus-rspack-helpers.js",
      format: "es",
      banner
    },
  ],
  context: "window",
  plugins: [
    resolve(),
    typescript()
  ]
}
