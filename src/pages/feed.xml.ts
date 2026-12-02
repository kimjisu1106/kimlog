import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from '../lib/posts';
import { SITE, SITE_TITLE, SITE_DESC, RSS_COUNT } from '../lib/site';

// jekyll-feed의 /feed.xml 대체. 최신순, 최근 RSS_COUNT건(피드는 경량 유지).
export async function GET(context: APIContext) {
  const posts = (await getPosts()).slice(0, RSS_COUNT);
  return rss({
    title: SITE_TITLE,
    description: SITE_DESC,
    site: context.site ?? SITE,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description ?? '',
      link: postHref(p),
    })),
  });
}
