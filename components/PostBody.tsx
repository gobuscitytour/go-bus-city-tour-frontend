import type { Post } from '@/lib/types';
import { fixLegacyLinks, isoDay, niceDate, plain } from '@/lib/site';
import { BtnIc } from './icons';
import { PostCard } from './BlogList';

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Table of contents from the body's <h2 id="..."> headings. */
function toc(body: string) {
  return [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(([, id, h]) => ({ id, text: plain(h) }));
}

/* One blog post: article (admin-authored HTML body) + sticky TOC/CTA, then "More guides". */
export default function PostBody({ post, others }: { post: Post; others: Post[] }) {
  const body = fixLegacyLinks((post.body || '').trim());
  const meta =
    `<p class="post__meta"><span>${esc(post.cat)}</span><time datetime="${isoDay(post.publishedAt)}">${niceDate(post.publishedAt)}</time>` +
    `<span>${post.mins} min read</span><span>By the GoBus team</span></p>\n`;
  return (
    <>
      <section className="section" id="article" aria-labelledby="hero-title">
        <div className="wrap post__grid">
          <article className="post__body" dangerouslySetInnerHTML={{ __html: meta + body }} />
          <aside className="post__side" aria-label="In this guide">
            <nav className="post__toc" aria-label="Table of contents">
              <p className="post__kw">In this guide</p>
              <ol>{toc(body).map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
            </nav>
            <div className="post__cta">
              <h3>Planning a{' '}<em>group trip?</em></h3>
              <p>Tell us the date, route and group size. We reply with one clear price.</p>
              <a className="btn btn--red" href="/#quote"><span className="btn__tx">Get a free quote</span><BtnIc /></a>
            </div>
          </aside>
        </div>
      </section>
      {others.length ? (
        <section className="section section--join" id="more" aria-labelledby="more-title">
          <div className="wrap">
            <div className="section-head rv">
              <div><p className="eyebrow">Keep reading</p>
                <h2 id="more-title">More guides for{' '}<em className="nl">your next trip.</em></h2></div>
              <p className="lead">Straight answers on planning group transportation in Chicago.</p>
            </div>
            <div className="ev is-open">
              {others.map((q) => <PostCard key={q.slug} p={q} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
