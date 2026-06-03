import { notFound } from 'next/navigation';
import Link from 'next/link';
import { sampleJobs, getJobBySlug, getJobsByCategory, getCompanyBySlug, timeAgo } from '@/data/jobs';
import type { Metadata } from 'next';
import JobCard from '@/components/JobCard';

export async function generateStaticParams() {
  return sampleJobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: 'Job Not Found' };
  return {
    title: `${job.title} — ${job.company}`,
    description: job.description.slice(0, 155),
  };
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const company = getCompanyBySlug(job.companySlug);
  const similarJobs = getJobsByCategory(job.categorySlug)
    .filter((j) => j.id !== job.id)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-surface-alt/50 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/jobs" className="hover:text-primary transition-colors">Jobs</Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-xs">{job.title}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <div className="animate-fade-in-up rounded-2xl border border-border bg-card p-6 md:p-8">
              {/* Header */}
              <div className="flex gap-4">
                <div
                  className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-2xl text-white text-2xl font-bold"
                  style={{ backgroundColor: company?.color || '#6366f1' }}
                >
                  {job.company[0]}
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                    {job.title}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <Link href={`/companies/${job.companySlug}`} className="font-medium text-primary hover:underline">
                      {job.company}
                    </Link>
                    <span>📍 {job.location}</span>
                    <span>🗓 Posted {timeAgo(job.postedDate)}</span>
                  </div>
                </div>
              </div>

              {/* Meta chips */}
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-semibold">{job.jobType}</span>
                <span className="px-3 py-1 rounded-lg bg-surface-alt text-muted-foreground text-sm font-medium">{job.experienceLevel}</span>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">{job.salaryRange}</span>
                <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm font-medium">{job.vacancies} vacancies</span>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-surface-alt text-muted-foreground text-xs font-medium border border-border">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-3">Job Description</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
              </div>

              {/* Requirements */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-3">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-3">Responsibilities</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Apply CTA */}
              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-purple-500/5 to-pink-500/10 border border-primary/20">
                <h3 className="text-lg font-semibold text-foreground">Ready to Apply?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Deadline: {new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-white font-semibold transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25"
                >
                  Apply Now →
                </a>
              </div>
            </div>

            {/* Similar Jobs */}
            {similarJobs.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">Similar Jobs</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {similarJobs.map((j) => (
                    <JobCard key={j.id} job={j} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-5">
              {/* Company Card */}
              {company && (
                <div className="animate-fade-in-up animation-delay-200 rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-4">About the Company</h3>
                  <Link href={`/companies/${company.slug}`} className="flex items-center gap-3 group">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-white text-lg font-bold transition-transform group-hover:scale-110"
                      style={{ backgroundColor: company.color }}
                    >
                      {company.name[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{company.name}</h4>
                      <p className="text-xs text-muted-foreground">{company.industry}</p>
                    </div>
                  </Link>
                  <p className="mt-3 text-xs text-muted-foreground line-clamp-3">{company.about}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                    <div className="p-2 rounded-lg bg-surface-alt">
                      <div className="text-xs font-bold text-foreground">{company.employeeCount}</div>
                      <div className="text-[10px] text-muted-foreground">Employees</div>
                    </div>
                    <div className="p-2 rounded-lg bg-surface-alt">
                      <div className="text-xs font-bold text-foreground">{company.openPositions}</div>
                      <div className="text-[10px] text-muted-foreground">Open Roles</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Job Info Card */}
              <div className="animate-fade-in-up animation-delay-300 rounded-2xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Job Overview</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Category', value: job.category, icon: '📂' },
                    { label: 'Location', value: job.location, icon: '📍' },
                    { label: 'Type', value: job.jobType, icon: '💼' },
                    { label: 'Experience', value: job.experienceLevel, icon: '📊' },
                    { label: 'Salary', value: job.salaryRange, icon: '💰' },
                    { label: 'Vacancies', value: `${job.vacancies} positions`, icon: '👥' },
                    { label: 'Views', value: job.views.toLocaleString('en-IN'), icon: '👁' },
                    { label: 'Deadline', value: new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), icon: '📅' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="text-sm">{item.icon}</span>
                      <div>
                        <div className="text-[11px] text-muted-foreground">{item.label}</div>
                        <div className="text-xs font-medium text-foreground">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Schema.org JobPosting */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'JobPosting',
            title: job.title,
            description: job.description,
            datePosted: job.postedDate,
            validThrough: job.deadline,
            employmentType: job.jobType === 'Full-Time' ? 'FULL_TIME' : job.jobType === 'Part-Time' ? 'PART_TIME' : job.jobType === 'Contract' ? 'CONTRACTOR' : 'OTHER',
            hiringOrganization: {
              '@type': 'Organization',
              name: job.company,
              sameAs: company?.website || '',
            },
            jobLocation: {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                addressLocality: job.location,
                addressCountry: 'IN',
              },
            },
          }),
        }}
      />
    </>
  );
}
