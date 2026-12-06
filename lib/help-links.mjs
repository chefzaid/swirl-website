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

// Help pages show a diagram as <img src="../diagrams/<name>.svg" alt="…">, on a
// line of its own. The site inlines the SVG instead (in a figure that scrolls
// sideways on a phone, so it takes the keyboard focus), so the diagram takes the
// page's theme (styles/docs.css colours its dg-* classes): the file's own
// <style> (its colours elsewhere, which the page's content security policy
// would block) and <title> go, and the alt text becomes its accessible name.
const DIAGRAM = /<img\s[^>]*?src="\.\.\/diagrams\/([a-z0-9-]+)\.svg"[^>]*>/g;
export function helpDiagrams(html, read) {
  return html
    .replace(/<p>\s*(<img\s[^>]*?src="\.\.\/diagrams\/[^>]*>)\s*<\/p>/g, '$1')
    .replace(DIAGRAM, (tag, name) => {
      const alt = /\salt="([^"]+)"/.exec(tag)?.[1];
      if (!alt) throw new Error(`Diagram ${name} has no alt text`);
      const svg = read(name)
        .replace(/<\?xml[^>]*\?>/, '')
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/<style>[\s\S]*?<\/style>/, '')
        .trim()
        .replace(/^<svg\s/, `<svg role="img" aria-label="${alt}" `);
      if (!svg.startsWith('<svg '))
        throw new Error(`Diagram ${name} is not an SVG`);
      return `<figure class="docs-diagram" tabindex="0">${svg}</figure>`;
    });
}
