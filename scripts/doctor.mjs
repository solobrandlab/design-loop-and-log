// Checks this computer has what the kit needs, and says how to fix anything missing.
//
//   npm run doctor
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, loadEnv, startChromium } from './lib.mjs';

const win = process.platform === 'win32';
const rows = [];
const add = (status, what, detail) => rows.push({ status, what, detail });

const [major] = process.versions.node.split('.').map(Number);
if (major >= 20) add('OK', 'Node.js', `version ${process.versions.node}`);
else add('NEEDED', 'Node.js', `version ${process.versions.node} is too old. Install the LTS version from https://nodejs.org, then open a new terminal.`);

const pwDir = resolve(ROOT, 'node_modules/playwright');
let browserOk = false;
if (!existsSync(pwDir)) add('NEEDED', 'Project packages', 'Not installed. Run: npm run setup');
else {
  add('OK', 'Project packages', 'installed');
  const r = await startChromium();
  if (r.browser) {
    await r.browser.close();
    browserOk = true;
    add('OK', 'Browser for renders', `${r.label}: renders, measurements and captures will work`);
  } else {
    add('NEEDED', 'Browser for renders', 'None found. Run: npx playwright install chromium. If that download is blocked (common on work networks), installing Google Chrome or Microsoft Edge works too. See playbooks/setup.md, "If setup fails on a work computer".');
  }
}

const git = spawnSync('git', ['--version'], { encoding: 'utf8', shell: win });
if (git.status === 0) {
  const inRepo = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: ROOT, encoding: 'utf8', shell: win }).stdout.trim() === 'true';
  add(inRepo ? 'OK' : 'OPTIONAL', 'Version history (git)', inRepo ? git.stdout.trim() + ', turned on for this folder' : git.stdout.trim() + ' installed, not turned on yet. Ask your AI assistant: "Turn on version history for this folder."');
} else {
  add('OPTIONAL', 'Version history (git)', win ? 'Not installed. Recommended. Download "Git for Windows" from https://git-scm.com/download/win and accept the defaults.' : 'Not installed. Recommended. Run `git --version` in Terminal and click Install when macOS offers the developer tools.');
}

loadEnv();
const hasEnv = existsSync(resolve(ROOT, '.env'));
if (process.env.OPENAI_API_KEY) add('OK', 'Image API (optional)', `OpenAI key found${process.env.IMAGE_MODEL ? ', model ' + process.env.IMAGE_MODEL : ', newest image model will be used'}. Test with: npm run image -- --test`);
else add('OFF', 'Image API (optional)', hasEnv ? '.env exists but OPENAI_API_KEY is empty. See playbooks/images.md.' : 'Not connected (optional). Images can come from your photos or from ChatGPT or Gemini instead. See playbooks/images.md.');

let version = '?';
try { version = readFileSync(resolve(ROOT, 'VERSION'), 'utf8').trim(); } catch {}
console.log(`\nDesign Loop & Log ${version}: setup check (${win ? 'Windows' : process.platform === 'darwin' ? 'macOS' : process.platform})\n`);
const w = Math.max(...rows.map(r => r.what.length));
for (const r of rows) console.log(`  ${r.status.padEnd(8)} ${r.what.padEnd(w)}  ${r.detail}`);
const needed = rows.filter(r => r.status === 'NEEDED').length;
console.log(needed ? `\n${needed} thing(s) still needed. Fix them, then run: npm run doctor\n` : '\nReady. Everything required is installed.\n');
process.exit(needed ? 1 : 0);
