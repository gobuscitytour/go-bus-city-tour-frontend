import type { Post } from '@/lib/types';
import { isoDay, niceDate } from '@/lib/site';
import { EvCard } from './ServicesGrid';

/** Card notch text for a post (optional `tagline` field; falls back to the category). */
export const postTagline = (p: Post) => p.tagline?.highlight ? p.tagline : { highlight: p.cat + ',', rest: '', em: `${p.mins} min read.` };

export function PostCard({ p }: { p: Post }) {
  return (
    <EvCard img={p.img} alt={p.alt} tagline={postTagline(p)} cta={{ href: `/blog/${p.slug}`, label: `Read: ${p.title}` }}>
      <p className="post__card-meta"><span>{p.cat}</span><time dateTime={isoDay(p.publishedAt)}>{niceDate(p.publishedAt)}</time>{p.mins} min read</p>
      <h3>{p.title}</h3>
      <p>{p.excerpt}</p>
    </EvCard>
  );
}

/* Blog index: every published post, newest first. */
export default function BlogList({ posts }: { posts: Post[] }) {
  return (
    <section className="section" id="posts" aria-labelledby="posts-title">
      <div className="wrap">
        <div className="section-head rv">
          <div><p className="eyebrow">Guides for group trips</p>
            <h2 id="posts-title">Plan your Chicago trip{' '}<em className="nl">like a pro.</em></h2></div>
          <p className="lead">Practical guides on charter bus prices, airport transfers, weddings, events and school trips, written by the GoBus team.</p>
        </div>
        <div className="ev is-open" id="postGrid">
          {posts.map((p) => <PostCard key={p.slug} p={p} />)}
        </div>
        {posts.length ? null : <p className="lead">New guides are coming soon.</p>}
      </div>
    </section>
  );
}
