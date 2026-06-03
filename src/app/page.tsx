import Link from 'next/link';
import { categories, companies, sampleJobs, blogPosts, getFeaturedJobs, timeAgo } from '@/data/jobs';
import JobCard from '@/components/JobCard';

const stats = [
  { value: '10,000+', label: 'Active Jobs', icon: '💼' },
  { value: '500+', label: 'Top Companies', icon: '🏢' },
  { value: '50 Lakh+', label: 'Job Seekers', icon: '👥' },
  { value: '12', label: 'Categories', icon: '📂' },
];

export default function HomePage() {
  const featuredJobs = getFeaturedJobs();

  return (
    <>
      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative hero-pattern overflow-hidden">
        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float animation-delay-200" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Updated Daily — June 2026
            </div>

            <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Find Your{' '}
              <span className="gradient-text">Dream Job</span>
              <br />
              Across India
            </h1>

            <p className="animate-fade-in-up animation-delay-200 mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Daily updates on latest job openings from top companies, government notifications,
              walk-in interviews, and career guidance — all in one place.
            </p>

            {/* Search Bar */}
            <div className="animate-fade-in-up animation-delay-300 mt-10 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-surface border border-border shadow-xl shadow-black/5">
                <div className="flex-1 flex items-center gap-2 px-4">
                  <span className="text-muted">🔍</span>
                  <input
                    type="text"
                    placeholder="Job title, company, or keyword..."
                    className="w-full py-3 bg-transparent text-foreground placeholder:text-muted text-sm focus:outline-none"
                  />
                </div>
                <Link
                  href="/jobs"
                  className="px-8 py-3 rounded-xl bg-primary text-white font-semibold text-sm transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 text-center"
                >
                  Search Jobs
                </Link>
              </div>

              {/* Quick Links */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
                <span>Popular:</span>
                {['TCS Hiring', 'SSC CGL 2026', 'Freshers Jobs', 'Remote Jobs', 'Government Jobs'].map(
                  (term) => (
                    <Link
                      key={term}
                      href="/jobs"
                      className="px-2.5 py-1 rounded-lg bg-surface-alt hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {term}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────────── */}
      <section className="relative -mt-6 z-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-surface border border-border shadow-lg shadow-black/5">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`animate-fade-in-up text-center ${i > 0 ? 'border-l border-border' : ''}`} style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-extrabold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED JOBS ────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                🔥 Featured Jobs
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Hand-picked opportunities from top companies
              </p>
            </div>
            <Link
              href="/jobs"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all jobs →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredJobs.slice(0, 6).map((job, i) => (
              <div key={job.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                <JobCard job={job} featured />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1 px-6 py-2.5 rounded-xl bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition-colors"
            >
              View all jobs →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES ───────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface-alt/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Browse by Category
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore jobs across 12+ career categories
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="animate-fade-in-up card-hover group relative rounded-2xl border border-border bg-card p-5 text-center overflow-hidden"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Gradient accent on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                  style={{ backgroundColor: cat.color }}
                />
                <div className="text-3xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-sm text-foreground">{cat.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cat.jobCount.toLocaleString('en-IN')} jobs
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 px-6 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-surface transition-colors"
            >
              View all categories →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TOP COMPANIES ────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              🏢 Top Companies Hiring
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover opportunities at India&apos;s leading employers
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {companies.map((company, i) => (
              <Link
                key={company.id}
                href={`/companies/${company.slug}`}
                className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card p-5 text-center"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white text-xl font-bold transition-transform group-hover:scale-110"
                  style={{ backgroundColor: company.color }}
                >
                  {company.name[0]}
                </div>
                <h3 className="mt-3 font-semibold text-sm text-foreground">{company.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{company.industry}</p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-semibold">
                    {company.openPositions} openings
                  </span>
                  <span className="text-[10px] text-amber-500 font-semibold">
                    ★ {company.rating}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST BLOG POSTS ────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface-alt/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                📝 Latest Articles
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Career advice, interview tips & hiring updates
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Read all articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card overflow-hidden"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Cover gradient */}
                <div className="h-40 bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <span className="text-5xl opacity-60">📰</span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold">
                      {post.category}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>By {post.author}</span>
                    <span>{timeAgo(post.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER CTA ───────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-primary via-purple-600 to-pink-600 p-8 md:p-12 overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative text-center max-w-xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Never Miss a Job Update 🔔
              </h2>
              <p className="mt-3 text-sm text-white/80">
                Get daily job alerts for your preferred category delivered straight to your inbox. 
                Join 50,000+ job seekers.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/15 text-white placeholder:text-white/50 text-sm border border-white/20 focus:outline-none focus:border-white/50"
                />
                <button className="px-6 py-3 rounded-xl bg-white text-primary font-semibold text-sm transition-all hover:bg-white/90 hover:shadow-lg">
                  Subscribe
                </button>
              </div>
              <p className="mt-3 text-[11px] text-white/50">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
