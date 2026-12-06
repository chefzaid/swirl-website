import assert from 'node:assert/strict';
import { test } from 'node:test';
import { helpUrl } from '../lib/help-links.mjs';

// Help pages link as in the swirl-cloud repository; the site serves them at
// /en/swirl-cloud/docs/<section>/<page>/.
const root = '/site/.help/pages';
const page = `${root}/installation/install.md`;

void test('links between help pages become site addresses', () => {
  assert.equal(
    helpUrl('../operations/backups-and-restore.md', page, root),
    '/en/swirl-cloud/docs/operations/backups-and-restore/',
  );
  assert.equal(
    helpUrl('first-steps.md#check-the-installation', page, root),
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
    assert.equal(helpUrl(url, page, root), url);
});
