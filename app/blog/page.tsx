import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import ServiceStrip from '@/components/ServiceStrip';
import BlogList from '@/components/BlogList';
import Ride from '@/components/Ride';
import { getPosts, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL, isoDay, unsplash } from '@/lib/site';

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: '/blog',
  title: 'Chicago Group Travel Blog & Bus Guides',
  description:
    "Guides for group travel in Chicago: charter bus prices, O'Hare and Midway transfers, wedding shuttles, convention transport and field trip buses.",
});

const HERO = '/assets/img/hero-blog.jpg';

export default async function BlogPage() {
  preload(HERO, { as: 'image', fetchPriority: 'high' });
  const [settings, posts] = await Promise.all([getSettings(), getPosts()]);
  const a = ANCHORS.blog;
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['Blog', '/blog']]),
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      url: `${SITE_URL}/blog`,
      name: 'Go Bus City Travel Blog',
      publisher: { '@id': `${SITE_URL}/#business` },
      inLanguage: 'en-US',
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: isoDay(p.publishedAt),
        image: unsplash(p.img, 1200),
      })),
    },
  ]);
  const cats = [...new Set(posts.map((p) => p.cat))];
  return (
    <Shell settings={settings} anchors={a} current="blog" image={HERO} jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Blog' }]}
        title="Guides for <em>group travel</em> in Chicago."
        lead="Prices, airport transfers, weddings, events and field trips. Straight answers from the people who drive Chicago every day."
        pill={[String(posts.length), 'Planning\nguides']}
        down="posts"
        downLabel="Scroll to the guides"
        image={HERO}
      />
      <ServiceStrip items={[...cats, 'Group tours', 'Sports teams']} href="#posts" />
      <BlogList posts={posts} />
      <Ride anchors={a} />
    </Shell>
  );
}
