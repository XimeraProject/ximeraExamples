// tex4npm.config.js
export default {
  root: '.',        // where to search for .tex files
  outDir: 'dist',   // mirrors source hierarchy
  workers: 4,       // parallel compilation (default: cpu count / 2)
  clean: true,      // delete TeX temp files before each compile
  sage: true,       // run sage if .sagetex.sage is generated
  exclude: ['**/dist/**', '**/dtxTests/Deprecated/**', '**/dtxTests/Hardcoded/**', '**/savedArchive/**'], // glob patterns to skip
  // exclude: ['**/dist/**', '**/dtxTests/**', '**/savedArchive/**'], // glob patterns to skip
};