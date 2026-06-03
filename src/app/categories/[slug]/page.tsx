import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getJobsByCategory } from '@/data/jobs';
import JobCard from '@/components/JobCard';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: 'Category Not Found' };
  return {
    title: `${category.name} Jobs`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const jobs = getJobsByCategory(slug);

  return (
    <>
      {/* Header */}
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-primary transition-colors">Categories</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{category.name}</span>
          </nav>

          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
              style={{ backgroundColor: `${category.color}15` }}
            >
              {category.icon}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {category.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{jobs.length}</span> jobs found in {category.name}
          </p>

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {jobs.map((job, i) => (
                <div key={job.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 rounded-2xl border border-border bg-card">
              <div className="text-5xl mb-4">{category.icon}</div>
              <h3 className="text-lg font-semibold">No jobs listed yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Check back soon — new jobs are posted daily!
              </p>
              <Link
                href="/jobs"
                className="mt-4 inline-flex px-5 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Browse all jobs
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
