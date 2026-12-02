// 홈 태그 워드클라우드 — 최근 1년 글의 태그 빈도. 누르면 그 태그로 검색.
import WordCloud from 'wordcloud';

const TOP_TAGS = 60; // 그리는 태그 수
const HEIGHT_MIN = 120; // 캔버스 높이(px) — 폭의 30%를 이 사이로
const HEIGHT_MAX = 200;
const FONT_MIN = 13; // 글자 크기(px) — 가장 잦은 태그가 FONT_MAX
const FONT_MAX = 52;
// 글자색은 global.css 토큰 --cloud1~6(다크모드 값을 따로 줄 수 있게)
const cloudColors = () => {
  const cs = getComputedStyle(document.documentElement);
  return [1, 2, 3, 4, 5, 6].map((i) => cs.getPropertyValue(`--cloud${i}`).trim());
};

export function drawTagCloud(canvasId: string) {
  fetch('/tags.json')
    .then((r) => r.json())
    .then((posts: { date: string; tags: string[] }[]) => {
      const now = new Date();
      const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
      const freq: Record<string, number> = {};
      posts.forEach((p) => {
        if (!p.tags || !p.date) return;
        if (new Date(p.date) < yearAgo) return;
        p.tags.forEach((tag) => {
          freq[tag] = (freq[tag] || 0) + 1;
        });
      });
      const list = Object.entries(freq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, TOP_TAGS);
      if (!list.length) return;
      const maxFreq = list[0][1];
      const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
      if (!canvas) return;
      const w = (canvas.parentElement as HTMLElement).offsetWidth;
      canvas.width = w;
      canvas.height = Math.round(Math.min(HEIGHT_MAX, Math.max(HEIGHT_MIN, w * 0.3)));
      const COLORS = cloudColors();
      WordCloud(canvas, {
        list,
        gridSize: Math.round(w / 60),
        weightFactor: (n: number) => Math.max(FONT_MIN, (n / maxFreq) * FONT_MAX),
        fontFamily: 'sans-serif',
        color: () => COLORS[Math.floor(Math.random() * COLORS.length)],
        backgroundColor: 'transparent',
        rotateRatio: 0,
        shrinkToFit: true,
        click: (item: [string, number]) => {
          location.href = '/search/?q=' + encodeURIComponent(item[0]);
        },
      });
    });
}
