// Publishes the site: stages every change, commits, and pushes to GitHub.
// GitHub Actions then rebuilds the live site.
//   npm run push                       -> commit message "Update site"
//   npm run push -- "Update prices"    -> custom commit message
import { execFileSync } from 'node:child_process';

const message = process.argv.slice(2).join(' ').trim() || 'Update site';
const git = (...args) => execFileSync('git', args, { stdio: 'inherit' });

git('add', '-A');

const hasChanges = execFileSync('git', ['status', '--porcelain']).toString().trim() !== '';
if (hasChanges) {
  git('commit', '-m', message);
} else {
  console.log('No new changes to commit. Pushing any earlier commits.');
}

try {
  git('push');
  console.log('\nPushed. The live site updates in about a minute (see the Actions tab on GitHub).');
} catch {
  console.error('\nPush failed. If GitHub has changes your Mac does not, run "git pull" and try again.');
  process.exit(1);
}
