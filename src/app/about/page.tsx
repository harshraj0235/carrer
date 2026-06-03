import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'RojgarResults is India\'s fastest growing job portal providing daily updates on latest jobs, government notifications, walk-in interviews, and career guidance.',
};

export default function AboutPage() {
  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            About <span className="gradient-text">RojgarResults</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Empowering India&apos;s workforce with the right opportunities
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10 space-y-8 animate-fade-in-up">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">Our Mission 🎯</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                RojgarResults was founded with a simple mission — to bridge the gap between India&apos;s talented workforce 
                and the best career opportunities available. We believe every qualified candidate deserves access to the 
                right job information, regardless of their location or background.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">What We Do 💼</h2>
              <ul className="space-y-3">
                {[
                  'Daily updates on latest job openings from top companies like TCS, Infosys, Wipro, Google, and Amazon',
                  'Government job notifications — SSC, UPSC, Banking, Railway, Defence, and State PSC',
                  'Walk-in interview updates across major Indian cities',
                  'Salary comparisons and career guidance for informed decision-making',
                  'Interview preparation resources — aptitude, coding, and HR questions',
                  'Company reviews and insider insights',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">Our Reach 📊</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: '10,000+', label: 'Active Jobs' },
                  { value: '500+', label: 'Companies' },
                  { value: '12+', label: 'Categories' },
                  { value: '50L+', label: 'Monthly Visitors' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-xl bg-surface-alt">
                    <div className="text-lg font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-3">Why Trust Us? ✅</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We manually verify every job listing before publishing. Our editorial team ensures that 
                all salary data, company information, and job requirements are accurate and up-to-date. 
                We never charge job seekers — our platform is 100% free for candidates.
              </p>
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                Have questions? <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a> — 
                we&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
