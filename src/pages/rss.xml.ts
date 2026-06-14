import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: 'Beacon & Ledger',
    description:
      'Plain-English accounting advice, startup finance tips, and business insights from Beacon & Ledger Consulting — ACCA-qualified, AAT Licensed, Xero Partner accountants based in Birmingham.',
    site: context.site!.toString(),
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}`,
      categories: post.data.tags,
      author: post.data.author,
    })),
    customData: '<language>en-gb</language>',
  });
}
