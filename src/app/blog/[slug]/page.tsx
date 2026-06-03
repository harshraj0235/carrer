import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts, getBlogBySlug, timeAgo } from '@/data/jobs';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-surface-alt/50 border-b border-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-xs">{post.title}</span>
          </nav>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="animate-fade-in-up">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">
              {post.category}
            </span>
            <span className="text-xs text-muted-foreground">{post.readTime}</span>
          </div>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                {post.author[0]}
              </div>
              <span className="font-medium text-foreground">{post.author}</span>
            </div>
            <span>·</span>
            <span>{timeAgo(post.publishedAt)}</span>
            <span>·</span>
            <span>{post.views.toLocaleString('en-IN')} views</span>
          </div>
        </div>

        {/* Cover */}
        <div className="animate-fade-in-up animation-delay-200 mt-8 h-64 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 via-purple-500/15 to-pink-500/20 flex items-center justify-center">
          <span className="text-7xl opacity-40">📰</span>
        </div>

        {/* Content */}
        <div className="animate-fade-in-up animation-delay-300 mt-10 prose prose-lg max-w-none">
          <p className="text-muted-foreground leading-relaxed text-base">
            {post.excerpt}
          </p>

          <div className="mt-8 p-6 rounded-2xl bg-surface-alt border border-border">
            <p className="text-sm text-muted-foreground">
              📝 <strong>Full article coming soon.</strong> This article is being prepared by our editorial team. 
              Subscribe to our newsletter to get notified when it&apos;s published.
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-lg bg-surface-alt text-muted-foreground text-xs font-medium border border-border">
              #{tag}
            </span>
          ))}
        </div>

        {/* Share */}
        <div className="mt-8 p-5 rounded-2xl border border-border bg-card flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-foreground">Found this helpful? Share it!</p>
          <div className="flex items-center gap-2">
            {['WhatsApp', 'Telegram', 'Twitter', 'LinkedIn'].map((platform) => (
              <button
                key={platform}
                className="px-3 py-1.5 rounded-lg bg-surface-alt text-xs font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="py-12 bg-surface-alt/50 border-t border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="card-hover group rounded-2xl border border-border bg-card p-5"
                >
                  <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-semibold">
                    {p.category}
                  </span>
                  <h3 className="mt-2 font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Schema.org Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            author: {
              '@type': 'Person',
              name: post.author,
            },
            datePublished: post.publishedAt,
          }),
        }}
      />
    </>
  );
}
