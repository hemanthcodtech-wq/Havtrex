import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import heroEmployers from '../assets/hero-employers.jpg';
import SEO from '../components/SEO';
import EmployerEnquiryForm from '../components/EmployerEnquiryForm';
import { STAFFING_SOLUTIONS, INDUSTRIES, RECRUITMENT_PROCESS } from '../data/siteData';

export default function EmployersPage() {
  return (
    <div className="pt-24">
      <SEO
        title="For Employers — Hire the Right Talent"
        description="Partner with HAVTREX LLC in New Jersey for flexible Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent Contractor Engagements."
        canonicalPath="/employers"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1F35] py-20 text-white lg:py-28">
        <img
          src={heroEmployers}
          alt="Leadership team reviewing workforce strategy"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            For Employers
          </span>
          <h1 className="hero-display mt-4 max-w-4xl font-heading font-extrabold">
            Hire the Right Talent.
            <br />
            <span className="text-[#00B8A9]">Move Your Business Forward.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Flexible staffing and recruitment solutions designed around your project timelines,
            organizational culture, and workforce goals.
          </p>
          <a
            href="#request-talent"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-7 py-3.5 font-nav text-sm font-semibold text-white hover:bg-[#00B8A9] transition-colors"
          >
            Request Talent <ArrowRight className="h-4 w-4" />
          </a>
          {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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

      {/* Employer Challenges */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
            Addressing Modern Hiring Challenges
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-lg font-bold text-[#0B1F35]">
                Shifting Project Demands
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Scale your workforce for defined initiatives or seasonal peaks without permanent
                overhead.
              </p>
              {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-lg font-bold text-[#0B1F35]">
                Specialized Skill Gaps
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Identify professionals with the exact technical and operational experience your team
                needs.
              </p>
              {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-lg font-bold text-[#0B1F35]">
                Time-Consuming Screening
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Streamline sourcing, evaluation, and interview coordination with clear communication.
              </p>
              {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
          {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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

      {/* Flexible Staffing Solutions */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="section-display font-heading font-bold text-[#0B1F35]">
            Flexible Staffing Solutions
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {STAFFING_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-[#00B8A9]">{sol.number}</span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#0B1F35]">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{sol.shortDesc}</p>
                  {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
                <Link
                  to={sol.slug}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#175CD3] hover:text-[#0B1F35]"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
                {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
          {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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

      {/* Process & Industry Coverage */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-[#0B1F35]">
              Our Recruitment Process
            </h2>
            <div className="mt-6 space-y-4">
              {RECRUITMENT_PROCESS.map((step) => (
                <div key={step.step} className="flex items-start gap-4 rounded-lg bg-white p-4 border border-[#DCE4ED]">
                  <span className="font-heading text-lg font-extrabold text-[#00B8A9]">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569]">{step.desc}</p>
                    {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
                  {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
              {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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

          <div>
            <h2 className="font-heading text-3xl font-bold text-[#0B1F35]">
              Potential Industry Coverage
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Industries we are structured to support, subject to client requirements.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.name}
                  className="flex items-center gap-2.5 rounded-lg border border-[#DCE4ED] bg-white px-4 py-3 text-sm font-medium text-[#0B1F35]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B8A9]" />
                  <span>{ind.name}</span>
                  {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
              {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
          {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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

      {/* Request Talent Form */}
      <section id="request-talent" className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#175CD3] uppercase">
              Employer Enquiry
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1F35]">
              Request Talent
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Share your hiring requirements and our team will connect with you promptly.
            </p>
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
          <div className="rounded-2xl border border-[#DCE4ED] bg-[#F2F6FA]/50 p-8">
            <EmployerEnquiryForm />
            {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
          {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
      {/* Employer FAQs & Contact CTA */}
      <section className="bg-[#F2F6FA] py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Employer FAQs</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                What engagement models does HAVTREX LLC support?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                We support Contract Staffing, Full-Time Recruitment, and eligible 1099 Independent
                Contractor Engagements, subject to applicable federal and state requirements.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-6">
              <h3 className="font-heading text-base font-bold text-[#0B1F35]">
                How do we get started?
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Submit your hiring requirements using the Request Talent form above or reach out
                via our Contact Us page.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0B1F35] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold">Have Questions Before Requesting?</h3>
              <p className="mt-1 text-sm text-white/75">
                Speak directly with our New Jersey team about your workforce needs.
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
