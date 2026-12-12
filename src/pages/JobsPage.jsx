import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { ACTIVE_JOBS } from '../data/siteData';

export default function JobsPage() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [engagement, setEngagement] = useState('');
  const [arrangement, setArrangement] = useState('');

  const filteredJobs = useMemo(() => {
    return ACTIVE_JOBS.filter((job) => {
      const matchKeyword =
        !keyword ||
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description.toLowerCase().includes(keyword.toLowerCase());
      const matchLocation =
        !location || job.location.toLowerCase().includes(location.toLowerCase());
      const matchEngagement = !engagement || job.engagementType === engagement;
      const matchArrangement = !arrangement || job.workArrangement === arrangement;
      return matchKeyword && matchLocation && matchEngagement && matchArrangement;
    });
  }, [keyword, location, engagement, arrangement]);

  return (
    <div className="pt-24">
      <SEO
        title="Find Jobs & Career Opportunities"
        description="Search genuine, active contract, full-time, and 1099 independent contractor opportunities with HAVTREX LLC."
        canonicalPath="/jobs"
      />

      {/* Header */}
      <section className="bg-[#0B1F35] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            Careers
          </span>
          <h1 className="hero-display mt-3 font-heading font-extrabold">
            Discover Your Next Opportunity.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/75">
            Explore genuine, active openings across Contract Staffing, Full-Time Recruitment, and
            eligible 1099 Engagements.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-[#DCE4ED] bg-[#F2F6FA] py-6">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="absolute top-3 left-3.5 h-4 w-4 text-[#475569]" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search keyword or title..."
              className="w-full rounded-md border border-[#DCE4ED] bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
            />
          </div>

          <div className="relative">
            <MapPin className="absolute top-3 left-3.5 h-4 w-4 text-[#475569]" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location (e.g., New Jersey)"
              className="w-full rounded-md border border-[#DCE4ED] bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
            />
          </div>

          <select
            value={engagement}
            onChange={(e) => setEngagement(e.target.value)}
            className="w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          >
            <option value="">All Engagement Types</option>
            <option value="Contract Staffing">Contract Staffing</option>
            <option value="Full-Time">Full-Time</option>
            <option value="1099 Engagement">1099 Engagement</option>
          </select>

          <select
            value={arrangement}
            onChange={(e) => setArrangement(e.target.value)}
            className="w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          >
            <option value="">All Work Arrangements</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-12 text-center">
              <Briefcase className="mx-auto h-11 w-11 text-[#00B8A9]" />
              <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B1F35]">
                No Active Job Openings Currently Listed
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
                HAVTREX LLC only displays genuine, active job openings. Submit your resume to our
                talent network so we can reach out when a matching opportunity becomes available.
              </p>
              <Link
                to="/job-seekers#submit-resume"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-6 py-3 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#0B1F35]"
              >
                Submit Resume <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredJobs.map((job) => (
                <div
                  key={job.slug}
                  className="rounded-xl border border-[#DCE4ED] bg-white p-6 shadow-xs"
                >
                  <h3 className="font-heading text-xl font-bold text-[#0B1F35]">{job.title}</h3>
                  <p className="mt-2 text-sm text-[#475569]">{job.location}</p>
                  <Link
                    to={`/jobs/${job.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#175CD3]"
                  >
                    View Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
