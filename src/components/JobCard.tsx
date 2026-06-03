import Link from 'next/link';
import { Job, timeAgo } from '@/data/jobs';

export default function JobCard({ job, featured = false }: { job: Job; featured?: boolean }) {
  return (
    <Link href={`/jobs/${job.slug}`} className="block">
      <div
        className={`card-hover relative rounded-2xl border bg-card p-5 ${
          featured
            ? 'border-primary/30 shadow-md shadow-primary/5'
            : 'border-border'
        }`}
      >
        {/* Featured badge */}
        {job.isFeatured && (
          <div className="absolute -top-2.5 right-4 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold uppercase tracking-wider">
            Featured
          </div>
        )}

        <div className="flex gap-4">
          {/* Company Logo Placeholder */}
          <div
            className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl text-white text-lg font-bold"
            style={{ backgroundColor: getCompanyColor(job.company) }}
          >
            {job.company[0]}
          </div>

          <div className="flex-1 min-w-0">
            {/* Title */}
            <h3 className="font-semibold text-foreground line-clamp-2 text-[15px] leading-snug group-hover:text-primary transition-colors">
              {job.title}
            </h3>

            {/* Company & Location */}
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="font-medium text-foreground/80">{job.company}</span>
              <span className="flex items-center gap-1">
                📍 {job.location}
              </span>
            </div>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold">
                {job.jobType}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-surface-alt text-muted-foreground text-[11px] font-medium">
                {job.experienceLevel}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold">
                {job.salaryRange.split('–')[0].trim()}
              </span>
            </div>

            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-surface-alt text-muted-foreground text-[10px] font-medium"
                >
                  {tag}
                </span>
              ))}
              {job.tags.length > 4 && (
                <span className="px-2 py-0.5 rounded-md bg-surface-alt text-muted text-[10px] font-medium">
                  +{job.tags.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>🏢 {job.vacancies} vacancies</span>
            <span>👁 {job.views.toLocaleString('en-IN')} views</span>
          </div>
          <span>{timeAgo(job.postedDate)}</span>
        </div>
      </div>
    </Link>
  );
}

function getCompanyColor(company: string): string {
  const colors: Record<string, string> = {
    'Tata Consultancy Services': '#1a1a2e',
    'Infosys': '#007cc3',
    'Wipro': '#44146A',
    'HCLTech': '#0078D4',
    'Google India': '#4285F4',
    'Microsoft India': '#00A4EF',
    'Amazon India': '#FF9900',
    'Reliance Industries': '#003DA5',
    'Staff Selection Commission': '#059669',
    'IBPS': '#0891b2',
    'Tata Motors': '#1a1a2e',
  };
  return colors[company] || '#6366f1';
}
