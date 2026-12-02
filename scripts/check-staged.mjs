// 커밋 전 스테이징 검사 — 보고만 하고 아무것도 바꾸지 않는다 (CLAUDE.md §3).
// 사용: node scripts/check-staged.mjs [내가 커밋할 경로…]
//   - 스테이징된 게시글 삭제(draft- 아닌 _content/*.md가 지워지거나 다른 이름으로 바뀜)를 잡는다.
//   - 경로를 주면, 그 밖의 스테이징(남의 변경)을 잡는다.
// 문제가 있으면 종료 코드 1.
import { execFileSync } from 'node:child_process';

const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=false', ...a], { encoding: 'utf8' });

const mine = process.argv.slice(2).map((p) => p.replace(/\\/g, '/').replace(/^\.\//, ''));
const rows = git('diff', '--cached', '--name-status', '-M', '-z')
  .split('\0')
  .filter(Boolean);

// -z 출력: 상태, 경로[, 새 경로] 가 차례로 온다
const staged = [];
for (let i = 0; i < rows.length; ) {
  const status = rows[i++];
  if (status.startsWith('R') || status.startsWith('C')) staged.push({ status: status[0], from: rows[i++], to: rows[i++] });
  else staged.push({ status, from: rows[i], to: rows[i++] });
}

const isPost = (p) => /^_content\/.+\.md$/.test(p) && !/(^|\/)draft-[^/]*$/i.test(p);
const isMine = (p) => !mine.length || mine.some((m) => p === m || p.startsWith(m.endsWith('/') ? m : m + '/'));

const problems = [];
for (const s of staged) {
  if (s.status === 'D' && isPost(s.from)) problems.push(`게시글 삭제        ${s.from}`);
  if (s.status === 'R' && isPost(s.from) && /(^|\/)draft-/i.test(s.to)) problems.push(`게시글 → 초안     ${s.from} → ${s.to}`);
  else if (s.status === 'R' && isPost(s.from)) problems.push(`게시글 이름 바뀜  ${s.from} → ${s.to}  (permalink 그대로인지 확인)`);
  for (const p of new Set([s.from, s.to])) if (!isMine(p)) problems.push(`내 경로 밖 스테이징 ${s.status} ${p}`);
}

console.log(`스테이징 ${staged.length}건`);
for (const s of staged) console.log(`  ${s.status} ${s.from}${s.to !== s.from ? ' → ' + s.to : ''}`);
if (problems.length) {
  console.log(`\n멈춰라 — ${problems.length}건`);
  for (const p of [...new Set(problems)]) console.log(`  ${p}`);
  console.log('\n남의 스테이징이면 건드리지 말고 내 경로만 pathspec으로 커밋한다. 게시글 삭제가 내 것이 아니면 INBOX에 알린다.');
  process.exit(1);
}
console.log('\n이상 없음');
