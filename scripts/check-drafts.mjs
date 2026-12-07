// 초안 기계 검사 — 보고만 하고 고치지 않는다 (CLAUDE.md §7).
// 사용: node scripts/check-drafts.mjs            (_content 아래 draft-*.md 전부)
//       node scripts/check-drafts.mjs 파일 [파일…]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = '_content';

function findDrafts(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...findDrafts(p));
    else if (/^draft-.*\.md$/i.test(name)) out.push(p);
  }
  return out;
}

const SECTION_ORDER = {
  devlog: ['오늘 한 일', '막힌 부분', '다음에 할 일'],
  daily: ['오늘 한 일', '어려웠던 점', '배운 점', '해야 할 일'],
  summary: ['요약', '제작 동기', '목표 설정', '주요 작업', '결과'],
};

// 존댓말: 인용부호 안은 뺀 뒤 문장 끝에서 찾는다.
const POLITE = /(습니다|입니다|합니다|됩니다|겁니다|봅니다|갑니다|집니다|킵니다|세요|어요|아요|해요|예요|이에요|네요|죠)[.!?]?$/;
// 명사형 종결: 「-ㅁ/-음」으로 끝나는 문장. 받침 ㅁ 음절을 유니코드로 검사한다.
const HANGUL_BASE = 0xac00;
function endsWithMieum(s) {
  const ch = s.at(-1);
  if (!ch) return false;
  const code = ch.charCodeAt(0) - HANGUL_BASE;
  if (code < 0 || code > 11171) return false;
  return code % 28 === 16; // 종성 ㅁ
}
// 명사형으로 끝나도 흔한 명사라 오탐이 많은 낱말
const MIEUM_OK = new Set(['사람', '마음', '처음', '다음', '이름', '모임', '그림', '바람', '요금', '기름', '조금', '지금', '오름', '구름', '보름', '알림', '흐름', '마름', '게임', '프로그램', '시스템', '아이템', '팀', '폼', '룸', '줌', '스팀', '드럼', '앨범', '프레임', '타임', '플랫폼', '크림', '시험', '리듬', '움', '하임', '컬럼', '뮤지엄', '스트림', '포럼', '림', '점', '힘', '꿈', '봄', '몸', '밤', '섬', '짐', '잠']);

// 받침 ㅂ 음절 + 니다(줍니다·씁니다·봅니다…)도 존댓말로 본다.
function endsWithBieupNida(s) {
  const t = s.replace(/[.!?]+$/, '');
  if (!t.endsWith('니다')) return false;
  const code = t.at(-3)?.charCodeAt(0) - HANGUL_BASE;
  return code >= 0 && code <= 11171 && code % 28 === 17; // 종성 ㅂ
}

function stripQuotes(s) {
  return s.replace(/「[^」]*」/g, '').replace(/"[^"]*"/g, '').replace(/'[^']*'/g, '').replace(/`[^`]*`/g, '');
}

// frontmatter를 읽는다 — 키(값·줄 번호), 끝 줄, categories 값 목록. 키가 겹치면 알린다.
function parseFrontmatter(lines, add) {
  const fm = {};
  let fmEnd = -1;
  if (lines[0] !== '---') return { fm, fmEnd, cats: [] };
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === '---') { fmEnd = i; break; }
    const m = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (m) {
      if (m[1] in fm) add(i + 1, 'frontmatter 키 중복', m[1]);
      fm[m[1]] = { v: m[2], n: i + 1 };
    }
  }
  // categories 값 — 다음 키가 나올 때까지의 「  - 값」 줄
  const cats = [];
  if (fm.categories) {
    for (let k = fm.categories.n; k < fmEnd; k++) {
      const c = lines[k].match(/^\s+-\s+(.+)$/);
      if (c) cats.push(c[1].trim());
      else if (/^[A-Za-z_]+:/.test(lines[k])) break;
    }
  }
  return { fm, fmEnd, cats };
}

const CATEGORY_SETS = ['apps,log', 'log,ue5', 'apps,summary', 'summary,ue5', 'today-i-learn', 'studio', 'studio,summary'];

function checkFrontmatter({ fm, fmEnd, cats }, isFragment, add) {
  if (isFragment) {
    if (fmEnd >= 0) add(1, '데일리 조각에 frontmatter가 있음');
    return;
  }
  if (fmEnd < 0) return add(1, 'frontmatter 없음');
  if (!fm.title) add(1, 'title 없음');
  if (!fm.date) add(1, 'date 없음');
  if (!fm.description || !fm.description.v.replace(/["']/g, '').trim()) add(fm.description?.n ?? 1, 'description 없음');
  if (fm.permalink && !fm.permalink.v.replace(/["']/g, '').trim()) add(fm.permalink.n, '빈 permalink: 키');
  if (!fm.categories) return add(1, 'categories 없음');
  if (!CATEGORY_SETS.includes([...cats].sort().join(','))) add(fm.categories.n, 'categories 확인', cats.join(', '));
}

// 본문 줄 검사. 2단계 제목(##) 목록을 돌려준다(섹션 순서 검사용).
function checkBody(lines, start, add) {
  let inCode = false;
  let section = '';
  const sections = [];
  for (let k = start; k < lines.length; k++) {
    const line = lines[k];
    const n = k + 1;
    const fence = line.match(/^\s*(```+|~~~+)(.*)$/);
    if (fence) {
      if (!inCode && !fence[2].trim()) add(n, '코드 펜스 언어 없음', line);
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      if (h[1].length === 2) { section = h[2].trim(); sections.push(section); }
      if (/(냐고|라고|달라고)\s*(물었다|했다)\s*$/.test(h[2])) add(n, '인용꼴 제목', line);
      if (/:\s*$/.test(h[2])) add(n, '문장 끝 콜론', line);
      continue;
    }
    if (line.includes('**')) add(n, '굵은 글씨', line);
    if (/\[\[[^\]]+\]\]/.test(line)) add(n, '위키링크', line);
    if (/지옥/.test(line)) add(n, '과장 클리셰(지옥)', line);
    if (/^\s*[-*]\s*$/.test(line)) add(n, '빈 불릿', line);
    const text = line.replace(/^\s*([-*]|\d+\.|>)\s*/, '').trim();
    if (!text || /^\|/.test(text) || /^!\[/.test(text) || /^---+$/.test(text)) continue;
    const bare = stripQuotes(text).replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (/:$/.test(bare) && !/https?:$/.test(bare)) add(n, '문장 끝 콜론', line);
    if (POLITE.test(bare) || endsWithBieupNida(bare)) add(n, '존댓말', line);
    const last = bare.replace(/[.!?。]+$/, '').split(/[\s—·,]/).pop() ?? '';
    if (section !== '해야 할 일' && section !== '다음에 할 일' && /^\s*-/.test(line) && endsWithMieum(last) && !MIEUM_OK.has(last) && !/다$/.test(last)) {
      add(n, '명사형 종결?', line);
    }
  }
  if (inCode) add(lines.length, '닫히지 않은 코드 펜스');
  return sections;
}

function checkSections(sections, order, add) {
  if (!order) return;
  const seen = sections.filter((s) => order.includes(s));
  const sorted = [...seen].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  if (seen.join('|') !== sorted.join('|')) add(1, '섹션 순서', seen.join(' → '));
  const extra = sections.filter((s) => !order.includes(s));
  if (extra.length) add(1, '규칙 밖 섹션', extra.join(', '));
}

function check(file) {
  const lines = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  const issues = [];
  const add = (n, kind, text) => issues.push({ n, kind, text: (text ?? '').trim().slice(0, 80) });
  const isDaily = /오늘 해낸 것/.test(file);
  const isFragment = isDaily && (/ - [^/\\]+\.md$/.test(file) || /-director\.md$/.test(file));

  const front = parseFrontmatter(lines, add);
  checkFrontmatter(front, isFragment, add);
  const sections = checkBody(lines, front.fmEnd >= 0 ? front.fmEnd + 1 : 0, add);
  const { cats } = front;
  const order = isDaily ? SECTION_ORDER.daily : cats.includes('summary') ? SECTION_ORDER.summary : cats.includes('log') ? SECTION_ORDER.devlog : null;
  checkSections(sections, order, add);
  return issues;
}

const args = process.argv.slice(2);
const files = args.length ? args : findDrafts(ROOT);
let total = 0;
let bad = 0;
const byKind = {};
for (const f of files) {
  const issues = check(f);
  if (!issues.length) continue;
  bad++;
  console.log(`\n${relative('.', f)}`);
  for (const it of issues) {
    total++;
    byKind[it.kind] = (byKind[it.kind] ?? 0) + 1;
    console.log(`  ${String(it.n).padStart(4)}  ${it.kind}${it.text ? `  | ${it.text}` : ''}`);
  }
}
console.log(`\n초안 ${files.length}편 중 ${bad}편에서 ${total}건`);
for (const [k, v] of Object.entries(byKind).sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
