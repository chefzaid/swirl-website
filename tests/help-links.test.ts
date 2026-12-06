import assert from 'node:assert/strict';
import { test } from 'node:test';
import { helpDiagrams, helpLinks, helpUrl } from '../lib/help-links.mjs';

// Help pages link as in the swirl-cloud repository; the site serves them at
// /en/swirl-cloud/docs/<section>/<page>/.
const page = 'installation/install';

void test('links between help pages become site addresses', () => {
  assert.equal(
    helpUrl('../operations/backups-and-restore.md', page),
    '/en/swirl-cloud/docs/operations/backups-and-restore/',
  );
  assert.equal(
    helpUrl('first-steps.md#check-the-installation', page),
    '/en/swirl-cloud/docs/installation/first-steps/#check-the-installation',
  );
});

void test('other links are left alone', () => {
  for (const url of [
    'https://kubernetes.io/docs/',
    'mailto:hello@example.com',
    '#run-the-installer',
    '/en/swirl-cloud/',
    'diagram.png',
    '../../outside.md',
  ])
    assert.equal(helpUrl(url, page), url);
});

void test('rendered pages get every link rewritten', () => {
  assert.equal(
    helpLinks(
      '<p><a href="prepare.md">Prepare</a> and <a class="x" href="https://example.com/">site</a></p>',
      page,
    ),
    '<p><a href="/en/swirl-cloud/docs/installation/prepare/">Prepare</a> and <a class="x" href="https://example.com/">site</a></p>',
  );
});

void test('diagrams are inlined with their alt text as accessible name', () => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">\n<title>Flow</title>\n<style>.dg-box{fill:#fff}</style>\n<rect class="dg-box"/></svg>\n';
  const read = (name: string) => {
    assert.equal(name, 'delivery');
    return svg;
  };
  const figure =
    '<figure class="docs-diagram" tabindex="0"><svg role="img" aria-label="A commit goes to production" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">\n\n\n<rect class="dg-box"/></svg></figure>';
  for (const html of [
    '<img src="../diagrams/delivery.svg" alt="A commit goes to production">',
    '<p><img src="../diagrams/delivery.svg" alt="A commit goes to production" /></p>',
  ])
    assert.equal(
      helpDiagrams(`<h2>Flow</h2>${html}`, read),
      `<h2>Flow</h2>${figure}`,
    );
  assert.throws(
    () => helpDiagrams('<img src="../diagrams/delivery.svg">', read),
    /alt text/,
  );
  assert.equal(
    helpDiagrams('<img src="photo.png" alt="x">', read),
    '<img src="photo.png" alt="x">',
  );
});
