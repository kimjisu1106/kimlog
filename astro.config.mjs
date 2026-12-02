import { defineConfig } from 'astro/config';
import { SITE } from './src/lib/site.ts';

// 본문 마크다운 이미지에 loading="lazy"를 빌드 때 붙인다.
// (페이지 끝 스크립트로 붙이면 이미 요청이 나간 뒤라 효과가 없다.)
function rehypeLazyImages() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = { loading: 'lazy', ...node.properties };
    }
    (node.children ?? []).forEach(walk);
  };
  return (tree) => walk(tree);
}

// KimLog 블로그 — Jekyll에서 이관. URL 1:1 보존이 최우선이라
// trailingSlash 'always' + build.format 'directory'로 Jekyll permalink(/:path/)를 그대로 재현한다.
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypeLazyImages] },
});
