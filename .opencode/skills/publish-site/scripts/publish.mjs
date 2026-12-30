#!/usr/bin/env node
// Publish skill library updates: validate, build, commit, push to GitHub and optionally trigger Cloudflare Pages.
import { execFileSync, spawnSync } from 'node:child_process';

const EXPECTED_REPOSITORY = 'YYT-0901/My-Skills';
const DEFAULT_SITE_ORIGIN = 'https://xiaobai-skills.pages.dev';

function usage() {
  console.log(`Usage: node .opencode/skills/publish-site/scripts/publish.mjs [--message <text>]

Runs typecheck and build, commits all changes, pushes main to GitHub and lets Cloudflare Pages rebuild.
Optional environment variables:
  SITE_ORIGIN                  Public site origin printed in the summary (default: ${DEFAULT_SITE_ORIGIN})
  CLOUDFLARE_DEPLOY_HOOK_URL   Cloudflare Pages deploy hook to POST after pushing (only when Git auto-deploy is off)`);
}

function parseArgs(argv) {
  let message = '';
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      usage();
      process.exit(0);
    }
    if (arg === '--message' || arg === '-m') {
      message = argv[++i]?.trim() ?? '';
      if (!message) throw new Error('Missing value for ' + arg);
      continue;
    }
    throw new Error('Unknown argument: ' + arg + '\nRun with --help for usage.');
  }
  return { message };
}

function capture(command, args, cwd) {
  return execFileSync(command, args, { cwd, encoding: 'utf8' }).trim();
}

function run(command, args, cwd, options = {}) {
  // npm is a .cmd shim on Windows; invoke it through cmd.exe without enabling shell args.
  const result =
    process.platform === 'win32' && command === 'npm'
      ? spawnSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `${command} ${args.join(' ')}`], {
          cwd,
          stdio: 'inherit',
          ...options,
        })
      : spawnSync(command, args, { cwd, stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} exited with code ${result.status ?? 'unknown'}`);
  }
}

async function main() {
  const { message } = parseArgs(process.argv.slice(2));
  const root = capture('git', ['rev-parse', '--show-toplevel'], process.cwd());
  process.chdir(root);

  const branch = capture('git', ['branch', '--show-current'], root);
  if (branch !== 'main') {
    throw new Error(`Publish must run on branch main (current: ${branch || 'detached HEAD'}).`);
  }

  const remote = capture('git', ['remote', 'get-url', 'origin'], root);
  if (!remote.includes(EXPECTED_REPOSITORY)) {
    throw new Error(`origin must point to https://github.com/${EXPECTED_REPOSITORY}.git (current: ${remote}).`);
  }

  const status = capture('git', ['status', '--porcelain'], root);
  if (!status) {
    console.log('Nothing to publish: working tree is clean.');
    return;
  }
  console.log('Changes to publish:\n' + status);

  console.log('\nRunning typecheck...');
  run('npm', ['run', 'typecheck'], root);

  console.log('\nBuilding site...');
  run('npm', ['run', 'build'], root);

  run('git', ['add', '-A'], root);
  const staged = spawnSync('git', ['diff', '--cached', '--quiet'], { cwd: root });
  if (staged.error) throw staged.error;
  if (staged.status === 0) {
    console.log('\nNo tracked changes to commit after building.');
    return;
  }
  if (staged.status !== 1) throw new Error(`git diff --cached --quiet exited with code ${staged.status}`);

  const commitMessage = message || `content: publish ${new Date().toISOString().slice(0, 10)}`;
  console.log(`\nCommitting: ${commitMessage}`);
  run('git', ['commit', '-m', commitMessage], root);

  console.log('\nPushing main to GitHub...');
  const push = spawnSync('git', ['push', 'origin', 'main'], { cwd: root, stdio: 'inherit' });
  if (push.error) throw push.error;
  if (push.status !== 0) {
    throw new Error(
      `git push failed with code ${push.status ?? 'unknown'}. The commit is kept locally; fix GitHub authentication and run "git push origin main".`,
    );
  }

  const fullHash = capture('git', ['rev-parse', 'HEAD'], root);
  const shortHash = capture('git', ['rev-parse', '--short', 'HEAD'], root);
  const hook = process.env.CLOUDFLARE_DEPLOY_HOOK_URL?.trim();

  if (hook) {
    let url;
    try {
      url = new URL(hook);
    } catch {
      throw new Error('CLOUDFLARE_DEPLOY_HOOK_URL is not a valid URL.');
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error('CLOUDFLARE_DEPLOY_HOOK_URL must use http or https.');
    }
    console.log('\nTriggering Cloudflare Pages deploy hook...');
    const response = await fetch(url, { method: 'POST' });
    if (!response.ok) {
      throw new Error(`Cloudflare deploy hook returned HTTP ${response.status}. The push succeeded; check the hook URL.`);
    }
    console.log('Cloudflare rebuild triggered.');
  } else {
    console.log('\nPush complete. Cloudflare Pages will rebuild automatically from its GitHub integration.');
  }

  const siteOrigin = (process.env.SITE_ORIGIN || DEFAULT_SITE_ORIGIN).replace(/\/$/, '');
  console.log(`\nPublished ${shortHash}: ${commitMessage}`);
  console.log(`Commit: https://github.com/${EXPECTED_REPOSITORY}/commit/${fullHash}`);
  console.log(`Site: ${siteOrigin}/`);
}

main().catch(error => {
  console.error('\nPublish failed: ' + (error instanceof Error ? error.message : String(error)));
  process.exit(1);
});
