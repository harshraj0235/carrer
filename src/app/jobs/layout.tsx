import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse All Jobs',
  description: 'Search and apply for the latest jobs across India. Filter by category, location, and experience.',
};

export default function JobsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
