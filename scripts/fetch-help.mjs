// Copies the Swirl Cloud help center (help/ in the public swirl-cloud
// repository) into .help/, which the docs pages render. The Markdown stays in
// swirl-cloud only; this site keeps no copy in Git.
//
//   SWIRL_CLOUD_HELP_DIR    a local help/ folder (default: ../swirl-cloud/help
//                           when that checkout exists)
//   SWIRL_CLOUD_REPOSITORY  Git URL to clone otherwise (default: in CI the
//                           runner's GitLab, else https://gitlab.swirlit.dev)
//   SWIRL_CLOUD_HELP_REF    branch or tag to clone (default: main)
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const target = resolve('.help');
const sibling = resolve('../swirl-cloud/help');

// The runner's own address for GitLab, without this project's job token: the
// repository is public, and another project's token is refused by its scope.
function repository() {
  if (process.env.SWIRL_CLOUD_REPOSITORY)
    return process.env.SWIRL_CLOUD_REPOSITORY;
  if (process.env.CI_REPOSITORY_URL) {
    const url = new URL(process.env.CI_REPOSITORY_URL);
    url.username = '';
    url.password = '';
    url.pathname = url.pathname.replace(/[^/]+$/, 'swirl-cloud.git');
    return url.href;
  }
  return 'https://gitlab.swirlit.dev/swirl/swirl-cloud.git';
}

function copyHelp(source, revision) {
  if (!existsSync(join(source, 'sections.yaml')))
    throw new Error(`No help center at ${source} (sections.yaml missing)`);
  rmSync(target, { recursive: true, force: true });
  cpSync(source, join(target, 'pages'), {
    recursive: true,
    filter: (path) => !path.endsWith('README.md'),
  });
  cpSync(join(source, 'sections.yaml'), join(target, 'sections.yaml'));
  rmSync(join(target, 'pages', 'sections.yaml'));
  writeFileSync(join(target, 'revision'), `${revision}\n`);
  const pages = readdirSync(join(target, 'pages'), { recursive: true }).filter(
    (file) => String(file).endsWith('.md'),
  );
  if (pages.length === 0) throw new Error('The help center has no pages');
  console.log(`Help center: ${pages.length} pages from ${revision}`);
}

const local = process.env.SWIRL_CLOUD_HELP_DIR
  ? resolve(process.env.SWIRL_CLOUD_HELP_DIR)
  : !process.env.CI && existsSync(join(sibling, 'sections.yaml'))
    ? sibling
    : undefined;

if (local) {
  copyHelp(local, `local ${local}`);
} else {
  const work = mkdtempSync(join(tmpdir(), 'swirl-cloud-help-'));
  try {
    const url = repository();
    const ref = process.env.SWIRL_CLOUD_HELP_REF || 'main';
    const git = (...args) =>
      execFileSync('git', args, { cwd: work, encoding: 'utf8' }).trim();
    git(
      'clone',
      '--quiet',
      '--depth=1',
      '--filter=blob:none',
      '--sparse',
      `--branch=${ref}`,
      url,
      'repository',
    );
    execFileSync('git', ['sparse-checkout', 'set', 'help'], {
      cwd: join(work, 'repository'),
    });
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: join(work, 'repository'),
      encoding: 'utf8',
    }).trim();
    copyHelp(join(work, 'repository', 'help'), `swirl-cloud ${ref} ${sha}`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
