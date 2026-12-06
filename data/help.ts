import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

// The Swirl Cloud help center, rendered from .help/pages/<section>/<page>.md
// (scripts/fetch-help.mjs copies it from the swirl-cloud repository). English
// only for now; build-time module, never bundled into the browser.
export const helpPath = '/en/swirl-cloud/docs/';
export const helpPagePath = (id: string) => `${helpPath}${id}/`;

const root = resolve('.help/pages');
if (!existsSync(root))
  throw new Error('The help center is missing: run `npm run help` first');

// Page ids, `<section>/<page>`, as the content collection names them.
export const helpPageIds = readdirSync(root, { recursive: true })
  .map((file) => String(file).replaceAll('\\', '/'))
  .filter((file) => /^[a-z0-9-]+\/[a-z0-9-]+\.md$/.test(file))
  .map((file) => file.slice(0, -'.md'.length))
  .sort((a, b) => a.localeCompare(b));
