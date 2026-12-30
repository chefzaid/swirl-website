import type { ContactDatabase } from '../db/index.ts';
import { poll } from './poll.ts';

// Contact intake retention on the website side: once an inquiry has been
// accepted by Odoo CRM (status = 'sent'), keep its local copy for 90 days for
// operational auditability, then remove both the message and its queue rows.
// Unsent ('queued' / 'manual') inquiries are never purged automatically.
// Expired rate-limit counters are removed on every sweep.
export const DEFAULT_RETENTION_DAYS = 90;
const DAY_MS = 86_400_000;
const RETENTION_POLL_MS = 3_600_000;
const BATCH_LIMIT = 500;

export interface RetentionResult {
  purgedInquiries: number;
  purgedRateLimits: number;
}

export async function purgeExpiredContactData(
  database: ContactDatabase,
  now = Date.now(),
  retentionDays = DEFAULT_RETENTION_DAYS,
): Promise<RetentionResult> {
  const cutoff = now - Math.max(1, Math.floor(retentionDays)) * DAY_MS;
  const expiredLimits = await database
    .prepare('DELETE FROM contact_rate_limits WHERE expires_at <= ?')
    .bind(now)
    .run();

  const notificationGuard = database.durableNotifications
    ? "AND NOT EXISTS (SELECT 1 FROM contact_notification_queue n WHERE n.contact_id = m.id AND n.status <> 'sent')"
    : '';
  const eligible = await database
    .prepare(
      `SELECT m.id FROM contact_messages m
       INNER JOIN contact_crm_queue q ON q.contact_id = m.id
       WHERE q.status = 'sent' AND m.created_at <= ? ${notificationGuard}
       ORDER BY m.created_at LIMIT ${BATCH_LIMIT}`,
    )
    .bind(cutoff)
    .run();

  const ids = (eligible.results as { id: string }[]).map((row) => row.id);
  let purgedInquiries = 0;
  if (ids.length > 0) {
    const placeholders = ids.map(() => '?').join(',');
    const statements = [];
    if (database.durableNotifications) {
      statements.push(
        database
          .prepare(
            `DELETE FROM contact_notification_queue WHERE contact_id IN (${placeholders})`,
          )
          .bind(...ids),
      );
    }
    statements.push(
      database
        .prepare(
          `DELETE FROM contact_crm_queue WHERE contact_id IN (${placeholders})`,
        )
        .bind(...ids),
      database
        .prepare(`DELETE FROM contact_messages WHERE id IN (${placeholders})`)
        .bind(...ids),
    );
    const results = await database.batch(statements);
    purgedInquiries = results.at(-1)?.meta.changes ?? 0;
  }

  return {
    purgedInquiries,
    purgedRateLimits: expiredLimits.meta.changes,
  };
}

export function startRetentionPoller(
  database: ContactDatabase,
  retentionDays = DEFAULT_RETENTION_DAYS,
): () => Promise<void> {
  return poll(
    () => purgeExpiredContactData(database, Date.now(), retentionDays),
    RETENTION_POLL_MS,
    'Contact retention cleanup unavailable',
  );
}
