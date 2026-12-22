// Run with: node --test .github/scripts/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { toFileId, broadcastName, findSegmentByName, pickPosts } from './newsletter_lib.mjs';

const now = new Date('2026-10-03T13:00:00Z');
const opts = { now, maxAgeDays: 7, maxPerRun: 1 };
const post = (fileId, date, draft = false) => ({ fileId, date: date ? new Date(date) : null, draft });

test('toFileId and broadcastName', () => {
  assert.equal(toFileId('content/blog/2026-10-a.md'), 'blog/2026-10-a.md');
  assert.equal(toFileId('blog/2026-10-a.md'), 'blog/2026-10-a.md');
  assert.equal(broadcastName('blog/2026-10-the-pointer-was-right.md'), 'post:blog-2026-10-the-pointer-was-right-md');
});

const LONG_ID = 'blog/2026-12-we-are-200000-people-on-awesome-go-it-still-isnt-easy.md';
const oldName = (fileId) => `post:${fileId.replace(/[/.]/g, '-')}`;

test('broadcastName keeps short names unchanged', () => {
  const id = 'blog/2026-10-a.md';
  assert.equal(broadcastName(id), oldName(id));
});

test('broadcastName keeps a name of exactly 70 chars unchanged', () => {
  const id = 'blog/' + 'a'.repeat(57) + '.md';
  assert.equal(oldName(id).length, 70);
  assert.equal(broadcastName(id), oldName(id));
});

test('broadcastName shortens names over 70 chars', () => {
  const name = broadcastName(LONG_ID);
  assert.equal(oldName(LONG_ID).length, 74);
  assert.ok(name.length <= 70);
  assert.match(name, /^post:blog-2026-12-we-are-200000[a-z0-9-]*[a-z0-9]-[0-9a-f]{8}$/);
});

test('broadcastName is deterministic', () => {
  assert.equal(broadcastName(LONG_ID), broadcastName(LONG_ID));
});

test('broadcastName differs for long ids sharing a prefix', () => {
  const prefix = 'blog/' + 'a'.repeat(80);
  const a = broadcastName(`${prefix}-one.md`);
  const b = broadcastName(`${prefix}-two.md`);
  assert.notEqual(a, b);
  assert.ok(a.length <= 70 && b.length <= 70);
});

test('broadcastName fits 70 chars for every post in content/blog', () => {
  const dir = new URL('../../content/blog/', import.meta.url);
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const name = broadcastName(toFileId(f));
    assert.ok(name.length <= 70, `${f}: ${name.length}`);
  }
});

test('findSegmentByName needs exactly one match', () => {
  const segs = [{ id: 's1', name: 'General' }, { id: 's2', name: 'news.avelino.run' }];
  assert.equal(findSegmentByName(segs, 'news.avelino.run').id, 's2');
  assert.throws(() => findSegmentByName([segs[0]], 'news.avelino.run'), /found 0/);
  assert.throws(() => findSegmentByName([...segs, { id: 's3', name: 'news.avelino.run' }], 'news.avelino.run'), /found 2/);
});

test('pickPosts sends only the newest recent unsent post', () => {
  const posts = [
    post('blog/2026-07-obcecado.md', '2026-07-18'),
    post('blog/2026-09-page.md', '2026-09-14'),
    post('blog/2026-10-01-a.md', '2026-10-01'),
    post('blog/2026-10-pointer.md', '2026-10-03'),
    post('blog/2026-10-draft.md', '2026-10-03', true),
    post('blog/no-date.md', null),
  ];
  assert.deepEqual(pickPosts(posts, new Set(), opts).map((p) => p.fileId), ['blog/2026-10-pointer.md']);
  // next run, after the pointer post is recorded: the other recent one goes
  assert.deepEqual(pickPosts(posts, new Set(['blog/2026-10-pointer.md']), opts).map((p) => p.fileId), ['blog/2026-10-01-a.md']);
});

test('pickPosts sends nothing once the backlog is older than the window', () => {
  const later = { ...opts, now: new Date('2026-10-11T00:00:00Z') };
  assert.deepEqual(pickPosts([post('blog/2026-10-pointer.md', '2026-10-03')], new Set(), later), []);
});
