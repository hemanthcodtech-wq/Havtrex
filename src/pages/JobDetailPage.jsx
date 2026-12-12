import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase } from 'lucide-react';
import SEO from '../components/SEO';
import { ACTIVE_JOBS } from '../data/siteData';

export default function JobDetailPage() {
  const { slug } = useParams();
  const job = ACTIVE_JOBS.find((j) => j.slug === slug);

  if (!job) {
    return (
      <div className="pt-32 pb-24">
        <SEO title="Opportunity Not Found" canonicalPath={`/jobs/${slug}`} />
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Briefcase className="mx-auto h-12 w-12 text-[#00B8A9]" />
          <h1 className="mt-4 font-heading text-3xl font-bold text-[#0B1F35]">
            This Position Is No Longer Active
          </h1>
          <p className="mt-3 text-sm text-[#475569]">
            The job opening you are looking for may have been filled or closed.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-md border border-[#DCE4ED] px-5 py-2.5 text-sm font-semibold text-[#0B1F35]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Jobs
            </Link>
            <Link
              to="/job-seekers#submit-resume"
              className="inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Submit Resume
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <SEO title={job.title} description={job.description} canonicalPath={`/jobs/${slug}`} />
      <div className="mx-auto max-w-4xl px-6">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#175CD3]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Jobs
        </Link>
        <h1 className="mt-6 font-heading text-4xl font-bold text-[#0B1F35]">{job.title}</h1>
        <p className="mt-4 text-base text-[#475569]">{job.description}</p>
      </div>
    </div>
  );
}
