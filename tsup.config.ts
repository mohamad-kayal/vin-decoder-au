import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    cli: 'src/cli.ts',
  },
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  target: 'node20',
  minify: false,
  splitting: false,
  shims: false,
  banner: ({ format }) => {
    return { js: '' };
  },
  esbuildOptions(options, { format }) {
    options.banner = {
      js: '',
    };
  },
  outExtension() {
    return { js: '.js' };
  },
  // Add shebang to CLI bundle only.
  onSuccess: 'node -e "import(\'node:fs\').then(fs=>{const p=\'dist/cli.js\';const s=fs.readFileSync(p,\'utf8\');if(!s.startsWith(\'#!\')) fs.writeFileSync(p,\'#!/usr/bin/env node\\n\'+s);fs.chmodSync(p,0o755);})"',
});
