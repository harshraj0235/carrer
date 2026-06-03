import Link from 'next/link';
import { companies } from '@/data/jobs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top Companies Hiring',
  description: 'Explore career opportunities at India\'s leading companies — TCS, Infosys, Wipro, Google, Microsoft, Amazon, and more.',
};

export default function CompaniesPage() {
  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Top <span className="gradient-text">Companies</span> Hiring
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Discover opportunities at India&apos;s leading employers
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {companies.map((company, i) => (
              <Link
                key={company.id}
                href={`/companies/${company.slug}`}
                className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card p-6"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-white text-xl font-bold transition-transform group-hover:scale-110"
                    style={{ backgroundColor: company.color }}
                  >
                    {company.name[0]}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {company.name}
                    </h2>
                    <p className="text-xs text-muted-foreground">{company.industry}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs">
                      <span className="text-amber-500 font-semibold">★ {company.rating}</span>
                      <span className="text-muted-foreground">· {company.headquarters}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {company.about}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold">
                      {company.openPositions} openings
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {company.employeeCount} employees
                    </span>
                  </div>
                  <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                    View →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
