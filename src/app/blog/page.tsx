import Link from 'next/link';
import { blogPosts, timeAgo } from '@/data/jobs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — Career Advice, Hiring Updates & Interview Tips',
  description: 'Read latest articles on job preparation, salary insights, company hiring updates, and career guidance for Indian job seekers.',
};

export default function BlogPage() {
  const featured = blogPosts.filter((p) => p.isFeatured);
  const rest = blogPosts.filter((p) => !p.isFeatured);

  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Career <span className="gradient-text">Blog</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Hiring updates, interview tips, salary insights & career guidance
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          {featured.length > 0 && (
            <div className="mb-12">
              <h2 className="text-lg font-bold mb-6">🔥 Featured Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {featured.map((post, i) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card overflow-hidden"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="h-48 bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <span className="text-6xl opacity-50">📰</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold">
                          {post.category}
                        </span>
                        <span className="text-[11px] text-muted-foreground">{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <span>By {post.author}</span>
                        <span>{post.views.toLocaleString('en-IN')} views · {timeAgo(post.publishedAt)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* All Posts */}
          <h2 className="text-lg font-bold mb-6">All Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...featured, ...rest].map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card overflow-hidden"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="h-36 bg-gradient-to-br from-primary/15 via-purple-500/15 to-pink-500/15 flex items-center justify-center">
                  <span className="text-4xl opacity-40">📰</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-semibold">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{post.author}</span>
                    <span>{timeAgo(post.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
