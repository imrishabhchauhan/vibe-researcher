import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { collect, forumPosts, giftWords, isWall, isoDate, line, outliers, unique } from '../skills/vibe-researcher/scripts/research.mjs';
import { run, scripts } from './helpers/run.mjs';

const work = mkdtempSync(join(tmpdir(), 'research-'));
after(() => rmSync(work, { recursive: true, force: true }));
const save = (name, data) => {
  const path = join(work, name);
  writeFileSync(path, typeof data === 'string' ? data : JSON.stringify(data));
  return path;
};
const wrap = (data) => ({ success: true, data: { alexandria: [{ provider: 'p', capability: 'c', data }] } });

// The shapes of real answers from December 2026, with invented people and texts.
const X_SEARCH = wrap({
  output: {
    data: {
      items: [
        { id: '1', authorUsername: 'ann', authorName: 'Ann', text: '@bob it broke after the update', createdUtc: 1798130255, likeCount: 3, replyCount: 1, viewCount: 90, media: [] },
        { id: '2', authorUsername: 'bob', authorName: 'Bob', text: 'fixed in 2.1', createdUtc: 1798130300, likeCount: 0, replyCount: 0, viewCount: 9, media: [] },
      ],
      nextCursor: 'cur_x',
    },
    found: true,
  },
  provider: 'AnyAPI',
  source: { id: 'lynx', name: 'Lynx', kind: 'anonymous' },
}); // prettier-ignore
const X_POSTS = wrap([
  { rest_id: '9', views: { count: '500' }, url: 'https://x.com/cara/status/9', note_tweet: { note_tweet_results: { result: { text: 'the whole long text' } } }, legacy: { full_text: 'the whole', favorite_count: 7, reply_count: 2, created_at: 'Fri Oct 16 18:58:49 +0000 2026', entities: { media: [{ id: 'm', url: 'https://t.co/a', text: 'not a post', author: 'x' }] } } },
]); // prettier-ignore
const LINKEDIN = wrap({
  elements: [
    { id: 'c1', linkedinUrl: 'https://l/1', commentary: 'Skills', createdAt: '2026-12-12T14:24:11.403Z', engagement: { likes: 1, comments: 1 }, actor: { id: 'a1', name: 'Dora', position: 'Boss', author: false }, replies: [{ id: 'c2', linkedinUrl: 'https://l/2', commentary: 'sent!', engagement: { likes: 0 }, actor: { id: 'a2', name: 'Emil', author: true } }] },
  ],
}); // prettier-ignore
const YOUTUBE = wrap({ comments: [{ id: 'y1', content: 'Nice', publishedTimeText: '2 weeks ago', publishedTime: '2026-12-10T16:37:49.907Z', author: { name: '@fay', isCreator: false }, engagement: { likes: 2, replies: 0 } }] }); // prettier-ignore

test('reads X, long X posts, LinkedIn with answers and YouTube', () => {
  const x = collect(X_SEARCH);
  assert.deepEqual(
    x.map((r) => [r.author, r.text, r.likes, r.comments, r.views]),
    [
      ['ann', '@bob it broke after the update', 3, 1, 90],
      ['bob', 'fixed in 2.1', 0, 0, 9],
    ],
  );
  const [post, ...rest] = collect(X_POSTS);
  assert.equal(rest.length, 0, 'the picture inside the post is no post');
  assert.deepEqual([post.author, post.text, post.likes, post.views, post.date], ['cara', 'the whole long text', 7, 500, '2026-10-16']);
  const [first, answer] = collect(LINKEDIN);
  assert.deepEqual([first.author, first.level, first.comments], ['Dora', 0, 1]);
  assert.deepEqual([answer.author, answer.level, answer.byAuthor], ['Emil', 1, true]);
  assert.equal(collect(YOUTUBE)[0].date, '2 weeks ago', 'a time computed from "2 weeks ago" is not shown as exact');
});

test('opens an answer that a tool saved as text inside JSON', () => {
  assert.equal(collect([{ type: 'text', text: JSON.stringify(X_SEARCH) }]).length, 2);
});

test('a comment without text is counted, not lost', () => {
  const [r] = collect({ comments: [{ id: 'z', author: 'gus', body: null, score: 4 }] });
  assert.equal(r.empty, true);
  assert.match(line(r, 100), /gus.*no text, probably a picture/);
});

test('doubles go, equal words of different people stay', () => {
  const list = [
    { id: 1, author: 'a', text: 'yes' },
    { id: 1, author: 'a', text: 'yes' },
    { id: 2, author: 'b', text: 'yes' },
  ];
  assert.equal(unique(list).length, 2);
});

test('gift words need three people, not three comments', () => {
  const say = (author) => ({ author, text: 'Skills!' });
  assert.deepEqual(giftWords([say('a'), say('b'), say('c')]), [{ word: 'skills', people: 3 }]);
  assert.deepEqual(giftWords([say('a'), say('a'), say('a')]), []);
});

test('an outlier is judged by its own author, and few posts are not judged', () => {
  const posts = [10, 10, 12, 9, 11, 40].map((likes, id) => ({ id, author: 'a', likes, comments: 0 }));
  const { rows, small } = outliers([...posts, { id: 99, author: 'big', likes: 9000, comments: 0 }]);
  assert.deepEqual(
    rows.map((r) => [r.id, r.by]),
    [[5, 'likes']],
  );
  assert.deepEqual(small, ['big']);
});

test('a login page with status 200 is a wall, an article about logins is not', () => {
  assert.ok(isWall('Title: Post\n\n## Log in or sign up for X\n\nSee what is happening and join the conversation'));
  assert.ok(isWall('Warning: Target URL returned error 403: Forbidden\n\nYou have been blocked by network security. To continue, log in'));
  assert.ok(isWall(''));
  assert.ok(!isWall(`How we built our login page. ${'We let people log in with a link in an email. '.repeat(5)}`));
});

test('forum posts keep their number, name and date', () => {
  const post = (n) => `<article class="message   js-post" data-author="hal${n}" id="p"><time datetime="2026-08-0${n}T08:00:00+0000"></time><a href="/post-1">\n #${n} </a><div class="bbWrapper">text &amp; ${n}<br>two</div><div class="js-selectToQuoteEnd"></div></article>`; // prettier-ignore
  assert.deepEqual(forumPosts(post(1) + post(2)), [
    { author: 'hal1', date: '2026-08-01T08:00:00+0000', number: 1, text: '#1 text & 1\ntwo' },
    { author: 'hal2', date: '2026-08-02T08:00:00+0000', number: 2, text: '#2 text & 2\ntwo' },
  ]);
  assert.deepEqual(forumPosts('<html>blocked</html>'), []);
});

test('a quote in a forum post shrinks to its author and first words', () => {
  const quote = `<blockquote data-quote="ida" class="q"><div class="bbCodeBlock-title">ida said:</div><div class="bbCodeBlock-expandContent js-x">${'long words '.repeat(20)}</div><div>Click to expand...</div></blockquote>`; // prettier-ignore
  const [p] = forumPosts(
    `<article class="message " data-author="jo"><a> #7 </a><div class="bbWrapper">${quote} I agree</div><div class="js-selectToQuoteEnd">`,
  );
  assert.match(p.text, /^#7 \[to ida: long words .{60,80}\.\.\.\]\s+I agree$/);
});

test('the same reply from two tools counts once, and the post itself is no comment', async () => {
  const search = save('search.json', { items: [
    { id: '50', conversationId: '50', authorUsername: 'ann', text: 'the post' },
    { id: '51', conversationId: '50', authorUsername: 'bob', text: 'a reply' },
  ] }); // prettier-ignore
  const replies = save('replies.json', { items: [{ authorHandle: 'bob', text: 'a reply', url: 'https://x.com/i/web/status/51' }] });
  const { stdout } = await run('research.mjs', ['read', replies, search, '--shown', '3']);
  assert.match(stdout, /1 of 3 read, 2 missing/);
});

test('dates in seconds, milliseconds and words', () => {
  assert.equal(isoDate(1798130255), '2026-12-24');
  assert.equal(isoDate(1797407753101), '2026-12-16');
  assert.equal(isoDate('3 days ago'), '3 days ago');
  assert.equal(isoDate(undefined), undefined);
});

test('read says how many are missing, with exit code 1', async () => {
  const file = save('x.json', X_SEARCH);
  const some = await run('research.mjs', ['read', file, '--shown', '5']);
  assert.equal(some.code, 1);
  assert.match(some.stdout, /2 of 5 read, 3 missing/);
  const all = await run('research.mjs', ['read', file, file, '--shown', '2']);
  assert.equal(all.code, 0);
  assert.match(all.stdout, /2 records, 2 doubles left out/);
});

test('nothing found, a broken file and wrong use are never a pass', async () => {
  const empty = await run('research.mjs', ['read', save('empty.json', wrap({ items: [] }))]);
  assert.equal(empty.code, 2);
  assert.match(empty.stdout, /not "nobody wrote anything"/);
  assert.equal((await run('research.mjs', ['read', save('bad.json', 'not json')])).code, 2);
  assert.equal((await run('research.mjs', ['read', 'x', '--shown', 'many'])).code, 2);
  assert.equal((await run('research.mjs', [])).code, 2);
});

test('a private address is never sent to another service', async () => {
  for (const link of ['http://localhost:3000/a', 'http://192.168.1.1/', 'https://user:pass@example.com/']) {
    const { code, stdout } = await run('research.mjs', ['open', link]);
    assert.equal(code, 2);
    assert.match(stdout, /private address/);
  }
});

// Claude Code opens a skill through a linked folder. The script then ran, printed nothing and ended with 0.
test('research.mjs works through a linked folder', () => {
  const link = join(work, 'linked-research.mjs');
  symlinkSync(scripts, link, 'junction');
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(link, 'research.mjs'), 'read', join(work, 'no-such-file')], {
    encoding: 'utf8',
  });
  assert.equal(status, 2);
  assert.match(stdout + stderr, /no-such-file/);
});
