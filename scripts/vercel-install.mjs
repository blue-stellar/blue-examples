import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const repos = [
  { name: 'blue-core', url: 'https://github.com/blue-stellar/blue-core.git' },
  { name: 'blue-passkey', url: 'https://github.com/blue-stellar/blue-passkey.git' },
  { name: 'blue-react', url: 'https://github.com/blue-stellar/blue-react.git' },
  { name: 'blue-ui', url: 'https://github.com/blue-stellar/blue-ui.git' },
];

console.log('--- Project Blue: Vercel Dependency Resolver ---');

for (const repo of repos) {
  const repoDir = path.resolve(process.cwd(), `../${repo.name}`);

  if (!fs.existsSync(repoDir)) {
    console.log(`[Vercel Setup] Cloning ${repo.name} from ${repo.url}...`);
    execSync(`git clone --depth 1 ${repo.url} "${repoDir}"`, { stdio: 'inherit' });

    console.log(`[Vercel Setup] Building sibling package ${repo.name}...`);
    execSync('pnpm install --frozen-lockfile=false && pnpm build', {
      cwd: repoDir,
      stdio: 'inherit',
    });
  } else {
    console.log(`[Vercel Setup] Sibling package ${repo.name} found at ${repoDir}`);
  }
}

console.log('[Vercel Setup] Installing blue-examples dependencies...');
execSync('pnpm install --frozen-lockfile=false', { stdio: 'inherit' });
console.log('[Vercel Setup] All dependencies successfully prepared.');
