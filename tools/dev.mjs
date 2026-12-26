import { watch } from 'node:fs';
import { spawnSync } from 'node:child_process';
const build = () =>
  spawnSync(process.execPath, ['tools/build.mjs'], { stdio: 'inherit' }).status === 0;
if (!build()) process.exit(1);
const { refresh } = await import('./serve.mjs');
let timer;
watch('src', { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (build()) {
      await refresh();
      console.log('Refresh the browser to see changes.');
    }
  }, 150);
});
