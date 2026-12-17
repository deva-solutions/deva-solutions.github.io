import { execSync } from 'node:child_process';

/** Build the site once before any test file runs. */
export default function setup() {
  execSync('npx astro build', { stdio: 'pipe' });
}
