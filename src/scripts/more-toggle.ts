// 프로젝트 묶음 목록(devlog·TIL)의 더보기/접기와 TIL 태그 필터.
// 줄이 보이는지 = 태그가 맞는가 && (필터 중이거나, 앞 MORE_AFTER개거나, 펼쳐 둔 묶음인가).
// 태그로 거르는 동안은 맞는 글을 다 보이고 더보기 버튼을 숨긴다. 「전체」로 돌아오면 접힘 상태를 되살린다.
let activeTag = '';

function applyGroup(group: HTMLElement) {
  const btn = group.querySelector<HTMLButtonElement>('.devlog-toggle');
  const expanded = btn?.getAttribute('aria-expanded') === 'true';
  let visible = 0;
  group.querySelectorAll<HTMLElement>('.devlog-list > li').forEach((li) => {
    const tags = li.dataset.tags ? li.dataset.tags.split(',') : [];
    const match = !activeTag || tags.includes(activeTag);
    const extra = li.classList.contains('devlog-extra-item');
    li.hidden = !(match && (activeTag || !extra || expanded));
    if (match) visible++;
  });
  group.hidden = visible === 0;
  if (btn) btn.hidden = !!activeTag;
}

export function setTagFilter(tag: string) {
  activeTag = tag;
  document.querySelectorAll<HTMLElement>('.devlog-group').forEach(applyGroup);
}

document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.devlog-toggle');
  const group = btn?.closest<HTMLElement>('.devlog-group');
  if (!btn || !group) return;
  const extras = group.querySelectorAll('.devlog-extra-item').length;
  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
  btn.textContent = isOpen ? `↓ 더보기 (${extras}개)` : '↑ 접기';
  applyGroup(group);
});
