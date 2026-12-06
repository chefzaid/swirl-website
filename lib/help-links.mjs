import { dirname, relative, resolve, sep } from 'node:path';

// Help pages link to each other as in the swirl-cloud repository, by relative
// .md path (../installation/install.md#run-the-installer); the site serves
// them at /en/swirl-cloud/docs/<section>/<page>/.
const helpRoot = resolve('.help/pages');

export function helpUrl(url, file, root = helpRoot) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || /^[#/]/.test(url)) return url;
  const [path, fragment] = url.split('#');
  if (!path.endsWith('.md')) return url;
  const target = relative(root, resolve(dirname(file), path))
    .split(sep)
    .join('/')
    .slice(0, -'.md'.length);
  if (target.startsWith('..')) return url;
  return `/en/swirl-cloud/docs/${target}/${fragment ? `#${fragment}` : ''}`;
}

// Remark plugin: rewrites the links of help pages only.
export function helpLinks() {
  return (tree, file) => {
    const path = file.path ? resolve(file.path) : '';
    if (!path.startsWith(helpRoot + sep)) return;
    const visit = (node) => {
      if (
        (node.type === 'link' || node.type === 'definition') &&
        typeof node.url === 'string'
      )
        node.url = helpUrl(node.url, path);
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
