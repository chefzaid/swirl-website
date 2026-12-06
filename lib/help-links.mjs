import { posix } from 'node:path';

// Help pages link to each other as in the swirl-cloud repository, by relative
// .md path (../installation/install.md#run-the-installer); the site serves
// them at /en/swirl-cloud/docs/<section>/<page>/. `from` is the linking page's
// id, `<section>/<page>`.
export function helpUrl(url, from) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || /^[#/]/.test(url)) return url;
  const [path, fragment] = url.split('#');
  if (!path.endsWith('.md')) return url;
  const target = posix
    .normalize(posix.join(posix.dirname(from), path))
    .slice(0, -'.md'.length);
  if (target.startsWith('..') || target.startsWith('/')) return url;
  return `/en/swirl-cloud/docs/${target}/${fragment ? `#${fragment}` : ''}`;
}

// Rewrites the links of a help page's rendered HTML.
export const helpLinks = (html, from) =>
  html.replace(
    /(<a\s[^>]*?href=")([^"]*)"/g,
    (_, start, url) => `${start}${helpUrl(url, from)}"`,
  );
