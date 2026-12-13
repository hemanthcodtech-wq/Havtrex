import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import heroAbout from '../assets/hero-about.jpg';
import SEO from '../components/SEO';

const CORE_VALUES = [
  'Integrity',
  'Professionalism',
  'Transparency',
  'Collaboration',
  'Respect',
  'Adaptability',
  'Commitment',
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      <SEO
        title="About Us"
        description="Learn about HAVTREX LLC, a New Jersey-based workforce solutions and recruitment company focused on meaningful connections between businesses and talented professionals."
        canonicalPath="/about"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071421] py-20 text-white lg:py-28">
        <img
          src={heroAbout}
          alt="Modern American corporate office"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            About HAVTREX LLC
          </span>
          <h1 className="hero-display mt-4 max-w-4xl font-heading font-extrabold">
            More Than Recruitment.
            <br />
            <span className="text-[#00B8A9]">Meaningful Connections.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Based in New Jersey, United States, HAVTREX LLC is an emerging staffing and workforce
            solutions company built on transparency, responsiveness, and a people-first approach.
          </p>
        </div>
      </section>

      {/* Our Story, Vision & Mission */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
                Our Story
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[#0B1F35]">
                Built for the Evolving Workforce
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                HAVTREX LLC was founded in New Jersey with a clear purpose: to connect
                forward-thinking businesses with qualified professionals through flexible
                engagement models—Contract Staffing, Full-Time Recruitment, and eligible 1099
                Independent Contractor Engagements.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                We believe staffing is not a transactional numbers game. It is about understanding
                the human and organizational needs behind every role and building lasting
                relationships grounded in trust.
              </p>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA] p-7">
                <span className="text-xs font-bold tracking-[0.18em] text-[#175CD3] uppercase">
                  Proposed Vision
                </span>
                <p className="mt-2 font-heading text-lg font-semibold text-[#0B1F35]">
                  To become a trusted workforce solutions partner that creates meaningful
                  connections between businesses and talented professionals.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA] p-7">
                <span className="text-xs font-bold tracking-[0.18em] text-[#00B8A9] uppercase">
                  Proposed Mission
                </span>
                <p className="mt-2 font-heading text-lg font-semibold text-[#0B1F35]">
                  To provide flexible, transparent and people-centered staffing solutions that
                  support business objectives and professional aspirations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#0B1F35] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            Proposed Core Values
          </span>
          <h2 className="section-display mt-3 font-heading font-bold">
            Principles That Guide Every Partnership.
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="text-xs font-bold text-[#00B8A9]">0{idx + 1}</span>
                <h3 className="mt-2 font-heading text-xl font-bold">{val}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Philosophy & Commitments */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#00B8A9] uppercase">
              Philosophy
            </span>
            <h3 className="mt-2 font-heading text-xl font-bold text-[#0B1F35]">
              Recruitment Philosophy
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              We believe great hiring starts with listening. By understanding both technical
              requirements and workplace culture, we focus on quality alignment rather than volume.
            </p>
          </div>
          <div className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#175CD3] uppercase">
              For Businesses
            </span>
            <h3 className="mt-2 font-heading text-xl font-bold text-[#0B1F35]">
              Employer Commitments
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Responsive communication, transparent candidate evaluation, and flexible engagement
              models tailored to your operational timelines.
            </p>
          </div>
          <div className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#00B8A9] uppercase">
              For Professionals
            </span>
            <h3 className="mt-2 font-heading text-xl font-bold text-[#0B1F35]">
              Candidate Commitments
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Respectful, honest communication, clear role expectations, and careful handling of
              your personal career information.
            </p>
          </div>
        </div>
      </section>

      {/* Location & CTA */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#175CD3] uppercase">
              <MapPin className="h-4 w-4 text-[#00B8A9]" /> New Jersey, United States
            </div>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1F35]">
              Ready to Connect With Our Team?
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#0B1F35]"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
