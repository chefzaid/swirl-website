import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { SqliteContactDatabase } from '../runtime/sqlite.ts';
import {
  DEFAULT_RETENTION_DAYS,
  purgeExpiredContactData,
} from '../runtime/retention.ts';

const DAY_MS = 86_400_000;

void test('purges synced inquiries past retention and expired rate limits while preserving unsent and recent records', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'swirl-retention-'));
  const db = new SqliteContactDatabase(
    join(dir, 'contact.sqlite'),
    resolve('db/migrations'),
  );
  try {
    const now = Date.UTC(2026, 11, 29, 12, 0, 0);
    const old = now - (DEFAULT_RETENTION_DAYS + 5) * DAY_MS;
    const recent = now - 10 * DAY_MS;

    const insertMessage = (id: string, createdAt: number) =>
      db
        .prepare(
          'INSERT INTO contact_messages (id,name,email,service,message,lang,created_at,notification_status) VALUES (?,?,?,?,?,?,?,?)',
        )
        .bind(
          id,
          'Ada Lovelace',
          'ada@example.com',
          'Swirl Cloud demo',
          'Interested in a sovereign deployment.',
          'en',
          createdAt,
          'unconfigured',
        );
    const insertQueue = (id: string, status: 'queued' | 'sent' | 'manual') =>
      db
        .prepare(
          'INSERT INTO contact_crm_queue (contact_id,status,attempts,run_at,lead_id) VALUES (?,?,?,?,?)',
        )
        .bind(id, status, 1, old, status === 'sent' ? 42 : null);

    await db.batch([
      insertMessage('old-sent', old),
      insertQueue('old-sent', 'sent'),
      insertMessage('old-queued', old),
      insertQueue('old-queued', 'queued'),
      insertMessage('old-manual', old),
      insertQueue('old-manual', 'manual'),
      insertMessage('recent-sent', recent),
      insertQueue('recent-sent', 'sent'),
      db
        .prepare(
          'INSERT INTO contact_rate_limits (key,count,expires_at) VALUES (?,?,?)',
        )
        .bind('expired-key', 3, now - 1000),
      db
        .prepare(
          'INSERT INTO contact_rate_limits (key,count,expires_at) VALUES (?,?,?)',
        )
        .bind('active-key', 1, now + 60_000),
    ]);

    const result = await purgeExpiredContactData(db, now);
    assert.equal(result.purgedInquiries, 1);
    assert.equal(result.purgedRateLimits, 1);

    const remainingMessages = (
      await db.prepare('SELECT id FROM contact_messages ORDER BY id').run()
    ).results.map((row) => (row as { id: string }).id);
    assert.deepEqual(remainingMessages, [
      'old-manual',
      'old-queued',
      'recent-sent',
    ]);

    const remainingQueue = (
      await db
        .prepare('SELECT contact_id FROM contact_crm_queue ORDER BY contact_id')
        .run()
    ).results.map((row) => (row as { contact_id: string }).contact_id);
    assert.deepEqual(remainingQueue, [
      'old-manual',
      'old-queued',
      'recent-sent',
    ]);

    const remainingLimits = (
      await db.prepare('SELECT key FROM contact_rate_limits ORDER BY key').run()
    ).results.map((row) => (row as { key: string }).key);
    assert.deepEqual(remainingLimits, ['active-key']);
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
