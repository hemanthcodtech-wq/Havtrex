import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroJobseekers from '../assets/hero-jobseekers.jpg';
import SEO from '../components/SEO';
import ResumeSubmissionForm from '../components/ResumeSubmissionForm';
import { STAFFING_SOLUTIONS } from '../data/siteData';

export default function JobSeekersPage() {
  return (
    <div className="pt-24">
      <SEO
        title="For Job Seekers — Your Next Opportunity"
        description="Explore contract, full-time, and 1099 independent contractor opportunities with HAVTREX LLC in New Jersey and beyond."
        canonicalPath="/job-seekers"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071421] py-20 text-white lg:py-28">
        <img
          src={heroJobseekers}
          alt="Ambitious professional in a contemporary American office"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            For Job Seekers
          </span>
          <h1 className="hero-display mt-4 max-w-4xl font-heading font-extrabold">
            Your Career.
            <br />
            <span className="text-[#00B8A9]">Your Next Opportunity.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Discover contract, full-time, and eligible independent contractor opportunities aligned
            with your skills, experience, and career aspirations.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-7 py-3.5 font-nav text-sm font-semibold text-white hover:bg-[#00B8A9] transition-colors"
            >
              Explore Jobs <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#submit-resume"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-nav text-sm font-semibold text-white hover:bg-white hover:text-[#0B1F35] transition-colors"
            >
              Submit Your Resume
            </a>
            {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
          {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
      </section>

      {/* Engagement Types */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Explore Engagement Types
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {STAFFING_SOLUTIONS.map((sol) => (
              <div key={sol.id} className="rounded-xl border border-[#DCE4ED] bg-white p-7">
                <span className="text-xs font-bold text-[#00B8A9]">{sol.number}</span>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#0B1F35]">{sol.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{sol.shortDesc}</p>
                {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
            ))}
            {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
          {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
      </section>

      {/* Resume Submission */}
      <section id="submit-resume" className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              Candidate Profile
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1F35]">
              Submit Your Resume
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Note: Submitting your profile does not guarantee job placement. Hiring decisions rest
              with the respective employer.
            </p>
            {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
          <div className="rounded-2xl border border-[#DCE4ED] bg-[#F2F6FA]/40 p-8">
            <ResumeSubmissionForm />
            {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
          {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
      </section>
      {/* Candidate Journey & Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Your Candidate Journey
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '01', title: 'Share Your Profile', desc: 'Submit your resume and career preferences securely.' },
              { step: '02', title: 'Role Alignment', desc: 'We review your experience against active employer requirements.' },
              { step: '03', title: 'Interview Coordination', desc: 'We facilitate transparent scheduling and communication.' },
              { step: '04', title: 'Next Chapter', desc: 'Move forward with contract, full-time, or eligible 1099 opportunities.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">{item.step}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Candidate FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                Does submitting a resume guarantee job placement?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                No. Hiring decisions rest solely with the respective employer. We focus on
                connecting qualified professionals with genuine opportunities.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What file formats are accepted for resumes?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We accept PDF and DOCX files up to 5MB. Please do not include sensitive identity
                documents such as Social Security numbers.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/75">
                Reach out to our team with questions about your application.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#00B8A9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
