import Link from 'next/link';
import { categories } from '@/data/jobs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse Job Categories',
  description: 'Explore jobs across 12+ career categories — Computer Science, Data Science, Government Jobs, Banking, Engineering, Healthcare, and more.',
};

export default function CategoriesPage() {
  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Job <span className="gradient-text">Categories</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Explore opportunities across {categories.length} career domains
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="animate-fade-in-up card-hover group rounded-2xl border border-border bg-card p-6 relative overflow-hidden"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Background gradient accent */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300"
                  style={{ backgroundColor: cat.color }}
                />

                <div className="relative flex items-start gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${cat.color}15` }}
                  >
                    {cat.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {cat.name}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-semibold"
                        style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
                      >
                        {cat.jobCount.toLocaleString('en-IN')} jobs
                      </span>
                      <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                        Explore →
                      </span>
                    </div>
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
