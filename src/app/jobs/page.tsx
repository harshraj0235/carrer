'use client';

import { useState, useMemo } from 'react';
import { sampleJobs, categories } from '@/data/jobs';
import JobCard from '@/components/JobCard';

const jobTypes = ['All', 'Full-Time', 'Part-Time', 'Contract', 'Internship', 'Remote', 'Walk-In'];
const experienceLevels = ['All', 'Fresher', '1-3 Years', '3-5 Years', '5-10 Years', '10+ Years'];

export default function JobsPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');

  const filteredJobs = useMemo(() => {
    return sampleJobs.filter((job) => {
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
      const matchesType = selectedType === 'All' || job.jobType === selectedType;
      const matchesExp = selectedExperience === 'All' || job.experienceLevel === selectedExperience;
      return matchesSearch && matchesCategory && matchesType && matchesExp;
    });
  }, [search, selectedCategory, selectedType, selectedExperience]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedType('All');
    setSelectedExperience('All');
  };

  const hasActiveFilters = search || selectedCategory !== 'All' || selectedType !== 'All' || selectedExperience !== 'All';

  return (
    <>
      {/* Header */}
      <section className="hero-pattern py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Browse All <span className="gradient-text">Jobs</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            {sampleJobs.length} active job opportunities across India
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 flex-shrink-0">
            <div className="sticky top-20 space-y-6">
              {/* Search */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <label className="text-sm font-semibold text-foreground">Search</label>
                <div className="mt-2 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-surface-alt border border-border">
                  <span className="text-muted text-sm">🔍</span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Title, company, skill..."
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <label className="text-sm font-semibold text-foreground">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="mt-2 w-full px-3 py-2.5 rounded-xl bg-surface-alt border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="All">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Type Filter */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <label className="text-sm font-semibold text-foreground">Job Type</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedType === type
                          ? 'bg-primary text-white'
                          : 'bg-surface-alt text-muted-foreground hover:bg-primary/10 hover:text-primary'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Filter */}
              <div className="rounded-2xl border border-border bg-card p-5">
                <label className="text-sm font-semibold text-foreground">Experience</label>
                <div className="mt-2 space-y-1.5">
                  {experienceLevels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedExperience(level)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        selectedExperience === level
                          ? 'bg-primary/10 text-primary border border-primary/20'
                          : 'text-muted-foreground hover:bg-surface-alt'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-surface-alt transition-colors"
                >
                  Clear all filters ✕
                </button>
              )}
            </div>
          </aside>

          {/* Job Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredJobs.length}</span> jobs
              </p>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="space-y-4">
                {filteredJobs.map((job, i) => (
                  <div key={job.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 rounded-2xl border border-border bg-card">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold">No jobs found</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try adjusting your search or filters
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-5 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
