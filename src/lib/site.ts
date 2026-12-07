// 사이트 전역 값 — 주소·제목·연락처·외부 ID·목록 숫자를 한 곳에 둔다.
// 여기 값을 바꾸면 head·피드·사이트맵·헤더·푸터가 같이 바뀐다.

export const SITE = 'https://kimlog.pages.dev';
export const SITE_TITLE = '김로그의 우당탕탕';
export const SITE_DESC = 'KIMLOG―Need, Learn and Build';

export const EMAIL = 'support@logstone.net';
export const YOUTUBE_HANDLE = '@kimlog0415';
export const YOUTUBE_URL = `https://www.youtube.com/${YOUTUBE_HANDLE}`;
export const PRIVACY_URL = 'https://logstone.net/kimlog/privacy/';
export const TERMS_URL = 'https://logstone.net/kimlog/terms/';

export const GTM_ID = 'GTM-TNJZ56S6';
export const ADFIT = {
  web: { unit: 'DAN-eseeNyWWDBquTVAI', width: 728, height: 90 },
  mobile: { unit: 'DAN-i7W2YzEhUz3zlsI3', width: 320, height: 50 },
};

// 목록 숫자
export const MORE_AFTER = 5; // 목록에서 이 수를 넘으면 나머지는 더보기로 접는다
export const SUGGESTED_COUNT = 4; // 추천글 수
export const SERIES_SCROLL_AFTER = 10; // 시리즈가 이보다 길면 카드 목록을 스크롤로
export const RSS_COUNT = 20; // 피드에 넣는 최근 글 수

// 헤더 메뉴
export const NAV = [
  { title: 'Dev Log', url: '/devlog/' },
  { title: 'Unreal Engine', url: '/ue5/' },
  { title: 'Apps', url: '/apps/' },
  { title: 'Studio', url: '/studio/' },
  { title: 'TIL', url: '/today-i-learn/' },
  { title: 'The Garden', url: '/garden/' },
  { title: 'Contact', url: '/contact/' },
];
// 사이트맵에 넣는 정적 페이지 = 홈 + 메뉴 + 메뉴 밖 페이지
export const SITEMAP_PAGES = ['/', ...NAV.map((n) => n.url), '/search/', '/reviews/', '/privacy-policy/'];

// 썸네일·YouTube 주소
export const projectThumb = (project: string) => `/assets/images/${project}.png`;
export const ytThumb = (id: string, size: 'hq' | 'mq' = 'hq') => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const ytEmbed = (id: string) => `https://www.youtube.com/embed/${id}`;

// JSON 엔드포인트 응답
export const jsonResponse = (data: unknown) =>
  new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });

// 리뷰 작성자 가리기 — 이름은 앞 두 글자 + *, @핸들은 앞 네 글자 + *. /reviews/와 The Garden 꽃밭이 같이 쓴다.
export function maskAuthor(author: string): string {
  return author[0] === '@' ? author.slice(0, 4) + '*' : author.slice(0, 2) + '*';
}
