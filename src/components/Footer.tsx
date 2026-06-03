import Link from 'next/link';

const footerLinks = {
  'Job Categories': [
    { href: '/categories/computer-science-it', label: 'Computer Science & IT' },
    { href: '/categories/data-science-ai', label: 'Data Science & AI' },
    { href: '/categories/government-jobs', label: 'Government Jobs' },
    { href: '/categories/banking-finance', label: 'Banking & Finance' },
    { href: '/categories/engineering', label: 'Engineering' },
    { href: '/categories/healthcare-pharma', label: 'Healthcare & Pharma' },
  ],
  'Top Companies': [
    { href: '/companies/tcs', label: 'TCS' },
    { href: '/companies/infosys', label: 'Infosys' },
    { href: '/companies/wipro', label: 'Wipro' },
    { href: '/companies/google-india', label: 'Google India' },
    { href: '/companies/microsoft-india', label: 'Microsoft India' },
    { href: '/companies/amazon-india', label: 'Amazon India' },
  ],
  'Resources': [
    { href: '/blog', label: 'Blog & Articles' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-bold text-lg">
                R
              </div>
              <span className="text-xl font-bold tracking-tight">
                Rojgar<span className="text-primary">Results</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              India&apos;s fastest growing job portal. Get daily updates on latest jobs, 
              government notifications, walk-in interviews, and career guidance.
            </p>
            {/* Social */}
            <div className="mt-5 flex items-center gap-3">
              {['Telegram', 'WhatsApp', 'YouTube', 'Instagram'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-alt text-muted-foreground text-xs font-bold transition-all hover:bg-primary hover:text-white"
                  aria-label={platform}
                >
                  {platform[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} RojgarResults. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
}
