import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { INDUSTRIES } from '../data/siteData';
import brandStatementImg from '../assets/brand-statement.jpg';

export default function IndustriesPage() {
  const { slug } = useParams();
  const selected = slug ? INDUSTRIES.find((i) => i.slug === slug) : null;

  if (selected) {
    const related = INDUSTRIES.filter((i) => i.slug !== selected.slug).slice(0, 3);

    return (
      <div className="pt-24">
        <SEO
          title={`${selected.name} Staffing`}
          description={selected.overview}
          canonicalPath={`/industries/${selected.slug}`}
        />

        {/* Detail Hero */}
        <section className="relative overflow-hidden bg-[#071421] py-24 text-white lg:py-32">
          <img
            src={selected.image}
            alt={selected.name}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#00B8A9] uppercase hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Industries
            </Link>
            <h1 className="hero-display mt-4 font-heading font-extrabold">{selected.name}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {selected.overview}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/employers#request-talent"
                className="rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white hover:bg-[#00B8A9] transition-colors"
              >
                Request Talent
              </Link>
              <Link
                to="/jobs"
                className="rounded-md border border-white/30 px-6 py-3.5 font-nav text-sm font-semibold text-white hover:bg-white hover:text-[#0B1F35] transition-colors"
              >
                Explore Opportunities
              </Link>
            </div>
          </div>
        </section>

        {/* Roles & Engagement Models */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
                Example Roles We Support
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Available across Contract Staffing, Full-Time Recruitment, and eligible 1099
                Engagements, subject to client requirements.
              </p>
              <ul className="mt-6 space-y-3">
                {selected.roles.map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-3 rounded-lg border border-[#DCE4ED] bg-[#F2F6FA]/60 px-4 py-3 text-sm font-medium text-[#0B1F35]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B8A9]" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DCE4ED] bg-[#F2F6FA] p-8">
              <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
                Flexible Engagement Models
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Whether you need project-based contract specialists, permanent full-time team
                members, or eligible 1099 independent contractors, HAVTREX LLC aligns recruitment
                around your operational goals.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0B1F35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
              >
                Discuss Your Needs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Related Industries */}
        <section className="bg-[#F2F6FA] py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Other Industries</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-6 transition-colors hover:border-[#00B8A9]"
                >
                  <span className="font-heading text-lg font-bold text-[#0B1F35]">{ind.name}</span>
                  <ArrowRight className="h-4 w-4 text-[#175CD3]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <SEO
        title="Industries"
        description="Explore industries HAVTREX LLC is structured to support across Contract Staffing, Full-Time Recruitment, and eligible 1099 Engagements."
        canonicalPath="/industries"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071421] py-20 text-white lg:py-28">
        <img
          src={brandStatementImg}
          alt="Professionals across diverse industries"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            Industries
          </span>
          <h1 className="hero-display mt-4 max-w-4xl font-heading font-extrabold">
            Talent for an
            <br />
            <span className="text-[#00B8A9]">Evolving World.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Industry sectors we are structured to support across contract, full-time, and eligible
            1099 independent contractor engagements, subject to client requirements.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="bg-[#F2F6FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                to={`/industries/${ind.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE4ED] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8A9] hover:shadow-lg"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-[#071421]">
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-heading text-lg font-bold text-[#0B1F35] group-hover:text-[#175CD3] transition-colors">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{ind.desc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#DCE4ED] px-6 py-3.5 text-xs font-semibold text-[#175CD3]">
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-[#0B1F35]">
            Looking for Talent in Your Industry?
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Share your hiring requirements with HAVTREX LLC and explore flexible staffing solutions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/employers#request-talent"
              className="inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-7 py-3.5 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#0B1F35]"
            >
              Request Talent <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#DCE4ED] px-7 py-3.5 font-nav text-sm font-semibold text-[#0B1F35] transition-colors hover:border-[#0B1F35]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
