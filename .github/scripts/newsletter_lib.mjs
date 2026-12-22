// Pure helpers for send_newsletter.mjs, kept apart so they can be unit tested:
//   node --test .github/scripts/

import { createHash } from 'node:crypto';

const DAY_MS = 24 * 60 * 60 * 1000;

/** "content/blog/x.md" or "blog/x.md" -> "blog/x.md", the id stored in .newsletter_state.json */
export const toFileId = (filePath) =>
  'blog/' + filePath.replace(/\\/g, '/').replace(/^(\.\/)?(content\/)?(blog\/)?/, '');

// Resend rejects broadcast names over 70 characters with a 422.
const MAX_BROADCAST_NAME = 70;

/**
 * Broadcast name in Resend. Also used to detect a post that was already sent,
 * so names of 70 chars or less must never change. Longer ones are cut and
 * get a short hash of the fileId to stay unique and deterministic.
 */
export function broadcastName(fileId) {
  const raw = `post:${fileId.replace(/[/.]/g, '-')}`;
  if (raw.length <= MAX_BROADCAST_NAME) return raw;
  const hash = createHash('sha256').update(fileId).digest('hex').slice(0, 8);
  return `${raw.slice(0, MAX_BROADCAST_NAME - 9).replace(/-+$/, '')}-${hash}`;
}

/** The one segment with this name. Throws if there is none or more than one: never send to anything else. */
export function findSegmentByName(segments, name) {
  const matches = segments.filter((s) => s.name === name);
  if (matches.length !== 1) {
    const found = segments.map((s) => s.name).join(', ') || '(none)';
    throw new Error(`Expected exactly one Resend segment named "${name}", found ${matches.length}. Segments: ${found}`);
  }
  return matches[0];
}

/**
 * Posts to email in this run: published, not sent yet, dated within maxAgeDays,
 * newest first, at most maxPerRun. The age limit keeps an old backlog of unsent
 * posts from going out all at once.
 * posts: [{ fileId, draft, date }]
 */
export function pickPosts(posts, sentIds, { now = new Date(), maxAgeDays, maxPerRun }) {
  return posts
    .filter((p) => !p.draft && !sentIds.has(p.fileId))
    .filter((p) => p.date && now - p.date <= maxAgeDays * DAY_MS)
    .sort((a, b) => b.date - a.date)
    .slice(0, maxPerRun);
}
