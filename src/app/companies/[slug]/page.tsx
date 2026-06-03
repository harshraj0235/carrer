import { notFound } from 'next/navigation';
import Link from 'next/link';
import { companies, getCompanyBySlug, getJobsByCompany } from '@/data/jobs';
import JobCard from '@/components/JobCard';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: 'Company Not Found' };
  return {
    title: `${company.name} — Jobs & Careers`,
    description: company.about.slice(0, 155),
  };
}

export default async function CompanyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const jobs = getJobsByCompany(slug);

  return (
    <>
      {/* Header */}
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/companies" className="hover:text-primary transition-colors">Companies</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{company.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl text-white text-3xl font-bold shadow-lg"
              style={{ backgroundColor: company.color }}
            >
              {company.name[0]}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">{company.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span>{company.industry}</span>
                <span>·</span>
                <span>📍 {company.headquarters}</span>
                <span>·</span>
                <span className="text-amber-500 font-semibold">★ {company.rating}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground max-w-2xl leading-relaxed">{company.about}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Founded', value: company.founded, icon: '📅' },
              { label: 'Employees', value: company.employeeCount, icon: '👥' },
              { label: 'Open Positions', value: company.openPositions.toString(), icon: '💼' },
              { label: 'Rating', value: `${company.rating} / 5.0`, icon: '⭐' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-lg mb-1">{stat.icon}</div>
                <div className="text-sm font-bold text-foreground">{stat.value}</div>
                <div className="text-[11px] text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold mb-6">
            Open Positions at {company.name} ({jobs.length})
          </h2>

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {jobs.map((job, i) => (
                <div key={job.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border border-border bg-card">
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-lg font-semibold">No current openings</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Check back soon for new opportunities at {company.name}
              </p>
            </div>
          )}

          {/* Visit website */}
          <div className="mt-8 text-center">
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-surface-alt transition-colors"
            >
              Visit {company.name} careers page →
            </a>
          </div>
        </div>
      </section>

      {/* Schema.org Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: company.name,
            url: company.website,
            description: company.about,
            foundingDate: company.founded,
            numberOfEmployees: {
              '@type': 'QuantitativeValue',
              value: company.employeeCount
            },
          }),
        }}
      />
    </>
  );
}
