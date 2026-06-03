import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the privacy policy for RojgarResults — how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Last updated: June 1, 2026
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10 animate-fade-in-up">
            <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">1. Information We Collect</h2>
                <p>
                  When you use RojgarResults, we may collect the following information:
                </p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Personal Information:</strong> Name, email address, and phone number when you subscribe to job alerts or contact us.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Usage Data:</strong> Pages viewed, time spent, browser type, device information, and IP address.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    <span><strong className="text-foreground">Cookies:</strong> We use cookies to improve your experience and for analytics purposes.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">2. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  {[
                    'Send you relevant job alerts and notifications',
                    'Improve our website content and user experience',
                    'Analyze website traffic and usage patterns',
                    'Respond to your inquiries and support requests',
                    'Comply with legal obligations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">3. Third-Party Services</h2>
                <p>
                  We may use third-party services such as Google Analytics and Google AdSense. 
                  These services may collect information about your browsing behavior. 
                  Please refer to their respective privacy policies for more details.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">4. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">5. Your Rights</h2>
                <p>
                  You have the right to access, correct, or delete your personal information. 
                  You can unsubscribe from our email alerts at any time using the unsubscribe link 
                  in our emails. For data deletion requests, contact us at contact@rojgarresults.in.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">6. External Links</h2>
                <p>
                  Our website contains links to external job application pages and company websites. 
                  We are not responsible for the privacy practices of these external sites. 
                  We encourage you to read their privacy policies.
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-foreground mb-3">7. Changes to This Policy</h2>
                <p>
                  We may update this privacy policy from time to time. Any changes will be posted 
                  on this page with an updated revision date. We encourage you to review this 
                  policy periodically.
                </p>
              </div>

              <div className="pt-6 border-t border-border">
                <p className="text-center">
                  Questions about our privacy practices?{' '}
                  <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
