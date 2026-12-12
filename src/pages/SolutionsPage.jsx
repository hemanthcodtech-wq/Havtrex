import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { STAFFING_SOLUTIONS, RECRUITMENT_PROCESS } from '../data/siteData';

export default function SolutionsPage() {
  const { type } = useParams();

  const selected = type
    ? STAFFING_SOLUTIONS.find((s) => s.slug === `/solutions/${type}`)
    : null;

  if (!selected) {
    return (
      <div className="pt-24">
        <SEO
          title="Staffing Solutions"
          description="Explore HAVTREX LLC staffing solutions: Contract Staffing, Full-Time Recruitment, and 1099 Independent Contractor Engagements."
          canonicalPath="/solutions"
        />
        <section className="bg-[#071421] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              Staffing Solutions
            </span>
            <h1 className="hero-display mt-4 max-w-4xl font-heading font-extrabold">
              Flexible Talent Solutions.
              <br />
              <span className="text-[#00B8A9]">Built Around Your Needs.</span>
            </h1>
          </div>
        </section>

        <section className="bg-[#F2F6FA] py-20">
          <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {STAFFING_SOLUTIONS.map((sol) => (
              <Link
                key={sol.id}
                to={sol.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE4ED] bg-white transition-all hover:border-[#00B8A9] hover:shadow-lg"
              >
                <div>
                  <img
                    src={sol.image}
                    alt={sol.title}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-7">
                    <span className="text-xs font-bold text-[#00B8A9]">{sol.number}</span>
                    <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1F35]">
                      {sol.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">{sol.shortDesc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#DCE4ED] px-7 py-4 text-sm font-semibold text-[#175CD3]">
                  <span>{sol.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const related = STAFFING_SOLUTIONS.filter((s) => s.id !== selected.id);

  return (
    <div className="pt-24">
      <SEO
        title={selected.title}
        description={selected.shortDesc}
        canonicalPath={selected.slug}
      />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-[#071421] py-24 text-white lg:py-32">
        <img
          src={selected.heroImage}
          alt={selected.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            Staffing Solution {selected.number}
          </span>
          <h1 className="hero-display mt-4 font-heading font-extrabold">{selected.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {selected.shortDesc}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/employers#request-talent"
              className="rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white hover:bg-[#00B8A9] transition-colors"
            >
              Request Talent
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-white/30 px-6 py-3.5 font-nav text-sm font-semibold text-white hover:bg-white hover:text-[#0B1F35] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Who it is for & Benefits */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Who This Service Is For</h2>
            <ul className="mt-6 space-y-4">
              {selected.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#475569]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8A9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">Key Benefits</h2>
            <ul className="mt-6 space-y-4">
              {selected.benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#475569]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#175CD3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Considerations */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[#DCE4ED] bg-white p-8">
            <h3 className="font-heading text-xl font-bold text-[#0B1F35]">
              Employer Considerations
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              {selected.employerConsiderations.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#175CD3]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#DCE4ED] bg-white p-8">
            <h3 className="font-heading text-xl font-bold text-[#0B1F35]">
              Candidate Considerations
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              {selected.candidateConsiderations.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8A9]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-3xl font-bold text-[#0B1F35]">Engagement Process</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RECRUITMENT_PROCESS.map((p) => (
              <div key={p.step} className="rounded-lg border border-[#DCE4ED] bg-[#F2F6FA]/60 p-6">
                <span className="font-heading text-2xl font-extrabold text-[#00B8A9]">
                  {p.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#0B1F35]">{p.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-3xl font-bold text-[#0B1F35]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            {selected.faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#DCE4ED] bg-white p-6">
                <h3 className="font-heading text-base font-bold text-[#0B1F35]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
            Related Staffing Solutions
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.id}
                to={r.slug}
                className="flex items-center justify-between rounded-xl border border-[#DCE4ED] p-6 transition-colors hover:border-[#00B8A9]"
              >
                <div>
                  <span className="text-xs font-bold text-[#00B8A9]">{r.number}</span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1F35]">{r.title}</h3>
                </div>
                <ArrowRight className="h-5 w-5 text-[#175CD3]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
