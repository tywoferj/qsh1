// Runs Next.js CLI (dev/build/start/lint). Works when "next" is not in PATH.
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectRoot = path.join(__dirname, '..');
const binDir = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin');
const nextJs = path.join(binDir, 'next.js');
const nextNoExt = path.join(binDir, 'next');

const nextPath = fs.existsSync(nextJs) ? nextJs : fs.existsSync(nextNoExt) ? nextNoExt : null;
if (!nextPath) {
  console.error('Next.js not found. Run: npm install');
  process.exit(1);
}

const args = process.argv.slice(2);
const result = spawnSync(process.execPath, [nextPath, ...args], {
  stdio: 'inherit',
  cwd: projectRoot,
});
process.exit(result.status ?? 1);
