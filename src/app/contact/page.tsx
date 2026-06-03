import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with RojgarResults for job posting inquiries, partnerships, feedback, or support.',
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            Have questions, feedback, or want to post a job? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              {[
                {
                  icon: '📧',
                  title: 'Email Us',
                  detail: 'contact@rojgarresults.in',
                  sub: 'We reply within 24 hours',
                },
                {
                  icon: '📱',
                  title: 'Telegram',
                  detail: '@RojgarResults',
                  sub: 'Join our channel for instant alerts',
                },
                {
                  icon: '📍',
                  title: 'Location',
                  detail: 'India',
                  sub: 'Remote-first team',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="animate-fade-in-up rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                      <p className="text-sm text-primary font-medium mt-0.5">{item.detail}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* For Employers */}
              <div className="animate-fade-in-up animation-delay-300 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <h3 className="font-semibold text-foreground text-sm mb-2">🏢 For Employers</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Want to post your job openings on RojgarResults? We offer free and premium job 
                  posting options. Reach millions of qualified candidates across India.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="animate-fade-in-up animation-delay-200 rounded-2xl border border-border bg-card p-6 md:p-8">
                <h2 className="text-lg font-bold text-foreground mb-6">Send us a message</h2>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Name</label>
                      <input
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 rounded-xl bg-surface-alt border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1.5">Email</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-surface-alt border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Subject</label>
                    <select className="w-full px-4 py-2.5 rounded-xl bg-surface-alt border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
                      <option>General Inquiry</option>
                      <option>Post a Job</option>
                      <option>Report an Issue</option>
                      <option>Partnership</option>
                      <option>Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-alt border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25"
                  >
                    Send Message →
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
