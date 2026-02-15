// Starts Next.js dev server (long-running). Uses next-cli.js.
const { spawn } = require('child_process');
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

const child = spawn(process.execPath, [nextPath, 'dev'], {
  stdio: 'inherit',
  cwd: projectRoot,
});
child.on('error', (err) => {
  console.error('Failed to start Next.js:', err.message);
  process.exit(1);
});
child.on('exit', (code) => process.exit(code ?? 0));
