// Installs the browser the kit renders with, then runs the setup check. Called by `npm run setup`
// after `npm install`.
//
// If the browser download fails (common on work networks that block large downloads), setup carries
// on: the kit can also use Google Chrome or Microsoft Edge if one is installed, and the setup check
// says which browser will be used.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from './lib.mjs';

const cli = resolve(ROOT, 'node_modules/playwright/cli.js');
if (!existsSync(cli)) {
  console.error('\n  The project packages did not install. Read the npm messages above, then see\n  playbooks/setup.md, "If setup fails on a work computer".\n');
  process.exit(1);
}

console.log('\nDownloading the headless browser (about 150 MB, a few minutes the first time)...\n');
const dl = spawnSync(process.execPath, [cli, 'install', 'chromium'], { stdio: 'inherit', cwd: ROOT });
if (dl.status !== 0) {
  console.log('\n  The browser download did not finish. That is common on work networks. Setup will try\n' +
    '  Google Chrome or Microsoft Edge instead; the check below says whether one was found.\n');
}

const doctor = spawnSync(process.execPath, [resolve(ROOT, 'scripts/doctor.mjs')], { stdio: 'inherit', cwd: ROOT });
process.exit(doctor.status ?? 1);
