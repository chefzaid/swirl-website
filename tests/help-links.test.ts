import assert from 'node:assert/strict';
import { test } from 'node:test';
import { helpLinks, helpUrl } from '../lib/help-links.mjs';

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
