import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import Shell from '@/components/Shell';
import PageHero from '@/components/PageHero';
import PostBody from '@/components/PostBody';
import { getPost, getPosts, getSettings } from '@/lib/api';
import { business, crumbs, graph, pageMetadata } from '@/lib/seo';
import { ANCHORS, SITE_URL, isoDay, keywords, plain, unsplash } from '@/lib/site';

export const revalidate = 3600;
/** New posts published after the build are rendered on first visit, then cached. */
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Page Not Found', robots: 'noindex, follow' };
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.seo || plain(post.title),
    description: post.desc,
    type: 'article',
    image: unsplash(post.img, 1200, 80, '&h=630'),
    publishedTime: isoDay(post.publishedAt),
    section: post.cat,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [settings, post, posts] = await Promise.all([getSettings(), getPost(slug), getPosts()]);
  if (!post) notFound();
  const heroImg = unsplash(post.img, 2400);
  preload(heroImg, { as: 'image', fetchPriority: 'high' });
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const title = plain(post.title);
  const words = plain(post.body || '').split(/\s+/).filter(Boolean).length;
  const day = isoDay(post.publishedAt);
  const ld = graph([
    business(settings),
    crumbs([['Home', '/'], ['Blog', '/blog'], [title, `/blog/${post.slug}`]]),
    {
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/blog/${post.slug}#article`,
      headline: title,
      description: post.desc,
      image: [unsplash(post.img, 1200, 80, '&h=630')],
      datePublished: day,
      dateModified: isoDay(post.updatedAt || post.publishedAt),
      inLanguage: 'en-US',
      wordCount: words,
      articleSection: post.cat,
      keywords: keywords(post.kw).join(', '),
      author: { '@type': 'Organization', name: 'Go Bus City Travel', url: `${SITE_URL}/` },
      publisher: { '@id': `${SITE_URL}/#business` },
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    },
  ]);
  return (
    <Shell settings={settings} anchors={ANCHORS.post} current="blog" image={heroImg} jsonLd={ld}>
      <PageHero
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.cat }]}
        title={post.h1}
        lead={post.excerpt}
        pill={[String(post.mins), 'Min\nread']}
        down="article"
        downLabel="Scroll to the article"
        image={heroImg}
      />
      <PostBody post={post} others={others} />
    </Shell>
  );
}
