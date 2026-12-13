import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import {
  ArrowRight,
  ArrowDown,
  Users,
  Briefcase,
  MessageSquare,
  Award,
  Handshake,
  RefreshCw,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import heroHome from '../assets/hero-home.jpg';
import brandStatementImg from '../assets/brand-statement.jpg';
import SEO from '../components/SEO';
import MagneticButton from '../components/MagneticButton';
import EmployerEnquiryForm from '../components/EmployerEnquiryForm';
import ResumeSubmissionForm from '../components/ResumeSubmissionForm';
import {
  STAFFING_SOLUTIONS,
  INDUSTRIES,
  COMPANY_VALUES,
  RECRUITMENT_PROCESS,
  ACTIVE_JOBS,
} from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const VALUE_ICONS = [
  Users,
  Briefcase,
  MessageSquare,
  Award,
  Handshake,
  RefreshCw,
  TrendingUp,
];

export default function HomePage() {
  const heroRef = useRef(null);
  const processRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.fromTo(
        '.hero-image-zoom',
        { scale: 1.08 },
        { scale: 1, duration: 1.8, ease: 'power2.out' }
      );

      gsap.from('.process-step', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: processRef.current,
          start: 'top 78%',
        },
      });

      gsap.utils.toArray('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>
      <SEO
        title="Workforce Solutions"
        description="HAVTREX LLC is a workforce solutions and recruitment company based in New Jersey connecting ambitious professionals with forward-thinking businesses through Contract Staffing, Full-Time Recruitment, and 1099 Engagements."
        keywords="Staffing company in New Jersey, Contract staffing New Jersey, Full-time recruitment services, Workforce solutions New Jersey, Talent acquisition services, Independent contractor opportunities"
        canonicalPath="/"
      />

      {/* 1. HOMEPAGE HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#071421] text-white pt-28 pb-20">
        {/* Background Image with Navy Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={heroHome}
            alt="Diverse professionals collaborating in a modern American office"
            className="hero-image-zoom h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071421]/90 via-[#071421]/65 to-[#0B1F35]/35" />
        </div>

        {/* Subtle Animated Geometric Brand Elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[18%] hidden h-72 w-72 rounded-full border border-[#00B8A9]/20 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] bottom-[16%] hidden h-40 w-40 border border-white/10 lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="max-w-4xl">
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#00B8A9] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00B8A9]" />
              TALENT. OPPORTUNITY. GROWTH.
            </div>

            <h1 className="hero-stagger hero-display mt-6 font-heading font-extrabold text-white">
              Connecting Businesses with the{' '}
              <span className="text-[#00B8A9]">Technology Talent</span> That Moves Them Forward.
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Connecting ambitious professionals with forward-thinking businesses through flexible
              staffing and recruitment solutions.
            </p>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4 font-nav">
              <MagneticButton>
                <Link
                  to="/employers#request-talent"
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#175CD3] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#00B8A9]"
                >
                  Find the Right Talent
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2.5 rounded-md border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:border-white hover:bg-white hover:text-[#0B1F35]"
              >
                Explore Opportunities
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#dual-audience"
            className="mt-16 inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-white/60 uppercase transition-colors hover:text-[#00B8A9]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#00B8A9]" />
          </a>
        </div>
      </section>

      {/* 2. DUAL AUDIENCE SPLIT-SCREEN SECTION */}
      <section id="dual-audience" className="grid grid-cols-1 lg:grid-cols-2">
        {/* For Employers */}
        <div className="relative overflow-hidden bg-[#0B1F35] px-8 py-20 text-white sm:px-14 lg:py-28">
          <div className="relative z-10 mx-auto max-w-lg">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              For Employers
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Build the Team That Moves You Forward.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Find professionals aligned with your business requirements, project goals and
              organizational culture through flexible recruitment solutions.
            </p>
            <Link
              to="/employers"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#00B8A9]"
            >
              Hire Talent <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* For Job Seekers */}
        <div className="relative overflow-hidden bg-[#F2F6FA] px-8 py-20 text-[#0B1F35] sm:px-14 lg:py-28">
          <div className="relative z-10 mx-auto max-w-lg">
            <span className="text-xs font-bold tracking-[0.2em] text-[#175CD3] uppercase">
              For Job Seekers
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Your Next Opportunity Starts Here.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Explore contract, full-time and independent contractor opportunities that align with
              your skills, experience and career aspirations.
            </p>
            <Link
              to="/job-seekers"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#0B1F35] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#175CD3]"
            >
              Find Opportunities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION */}
      <section className="reveal-section bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
                WHO WE ARE
              </span>
              <h2 className="section-display mt-3 font-heading font-bold text-[#0B1F35]">
                More Than Recruitment.
                <br />
                <span className="editorial-serif italic font-normal text-[#175CD3]">
                  Meaningful Connections.
                </span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#475569]">
                HAVTREX LLC is a workforce solutions and recruitment company based in New Jersey,
                focused on connecting businesses with qualified professionals and helping individuals
                discover meaningful career opportunities.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Our approach brings together flexible engagement models, professional communication
                and an understanding of the evolving workforce. We aim to build lasting
                relationships with employers and candidates through transparency, responsiveness and
                a people-first approach.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#DCE4ED] pt-6 text-sm font-semibold text-[#0B1F35]">
                <div>Technology &amp; workforce focus</div>
                <div>Flexible engagement models</div>
                <div>Employer-focused solutions</div>
                <div>Candidate-centered approach</div>
              </div>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#0B1F35] px-6 py-3 font-nav text-sm font-semibold text-[#0B1F35] transition-colors hover:bg-[#0B1F35] hover:text-white"
              >
                Discover Our Story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1200&q=80"
                  alt="Professionals discussing workforce strategy"
                  className="h-[460px] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STAFFING SOLUTIONS SECTION */}
      <section className="reveal-section bg-[#F2F6FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              WHAT WE DO
            </span>
            <h2 className="section-display mt-3 font-heading font-bold text-[#0B1F35]">
              Flexible Talent Solutions.
              <br />
              Built Around Your Needs.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {STAFFING_SOLUTIONS.map((sol) => (
              <Link
                key={sol.id}
                to={sol.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE4ED] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00B8A9] hover:shadow-xl"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 rounded-md bg-[#071421]/85 px-3 py-1 font-heading text-xs font-bold text-[#00B8A9] backdrop-blur-xs">
                      {sol.number}
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="font-heading text-2xl font-bold text-[#0B1F35] group-hover:text-[#175CD3] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">{sol.shortDesc}</p>
                    <p className="mt-3 text-xs leading-relaxed text-[#475569]/90">{sol.subDesc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#DCE4ED] px-7 py-4 text-sm font-semibold text-[#175CD3]">
                  <span>{sol.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES SECTION */}
      <section id="industries" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
                Industries
              </span>
              <h2 className="section-display mt-3 font-heading font-bold text-[#0B1F35]">
                Talent for an Evolving World.
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[#475569]">
                Industry sectors we are structured to support across contract, full-time, and
                eligible 1099 engagements.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous industry"
                className="ind-prev flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4ED] text-[#0B1F35] transition-colors hover:border-[#175CD3] hover:text-[#175CD3]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next industry"
                className="ind-next flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4ED] text-[#0B1F35] transition-colors hover:border-[#175CD3] hover:text-[#175CD3]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-12">
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{ prevEl: '.ind-prev', nextEl: '.ind-next' }}
              autoplay={{ delay: 4500, disableOnInteraction: true }}
              spaceBetween={24}
              slidesPerView={1.15}
              breakpoints={{
                640: { slidesPerView: 2.15 },
                1024: { slidesPerView: 3.25 },
              }}
            >
              {INDUSTRIES.map((ind) => (
                <SwiperSlide key={ind.name}>
                  <div className="group relative h-80 overflow-hidden rounded-xl bg-[#071421]">
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071421] via-[#071421]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-heading text-xl font-bold">{ind.name}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/80">{ind.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE HAVTREX */}
      <section className="bg-[#0B1F35] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              Why Choose HAVTREX
            </span>
            <h2 className="section-display mt-3 font-heading font-bold text-white">
              A Better Approach to Talent.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#00B8A9]/50"
                >
                  <Icon className="h-6 w-6 text-[#00B8A9]" />
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. RECRUITMENT PROCESS */}
      <section ref={processRef} className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
              Our Process
            </span>
            <h2 className="section-display mt-3 font-heading font-bold text-[#0B1F35]">
              From First Conversation
              <br />
              to the Right Connection.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RECRUITMENT_PROCESS.map((item) => (
              <div
                key={item.step}
                className="process-step relative rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/60 p-7"
              >
                <div className="font-heading text-3xl font-extrabold text-[#00B8A9]">
                  {item.step}
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#0B1F35]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED JOB OPPORTUNITIES */}
      <section className="bg-[#F2F6FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
                Careers
              </span>
              <h2 className="section-display mt-3 font-heading font-bold text-[#0B1F35]">
                Discover Your Next Opportunity.
              </h2>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#175CD3] hover:text-[#0B1F35]"
            >
              View All Opportunities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {ACTIVE_JOBS.length === 0 ? (
            <div className="mt-12 rounded-xl border border-[#DCE4ED] bg-white p-10 text-center sm:p-14">
              <Search className="mx-auto h-10 w-10 text-[#00B8A9]" />
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B1F35]">
                No Active Openings Listed Right Now
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
                We only publish genuine, active job openings. Submit your resume below to be
                considered as new contract, full-time, and 1099 opportunities open up.
              </p>
              <a
                href="#submit-resume"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-6 py-3 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#0B1F35]"
              >
                Submit Resume <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ) : null}
        </div>
      </section>

      {/* 9. FULL-WIDTH BRAND STATEMENT */}
      <section className="relative overflow-hidden bg-[#071421] py-28 text-center text-white lg:py-36">
        <img
          src={brandStatementImg}
          alt="Professionals in a contemporary office environment"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          loading="lazy"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <h2 className="section-display font-heading font-bold text-white">
            Behind Every Successful Business
            <br />
            <span className="text-[#00B8A9]">Are Exceptional People.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            We believe meaningful professional connections create opportunities for individuals and
            businesses to grow together.
          </p>
        </div>
      </section>

      {/* 10. EMPLOYER & CANDIDATE CTA FORMS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Employer CTA */}
            <div className="rounded-2xl border border-[#DCE4ED] bg-[#F2F6FA]/50 p-8 sm:p-10">
              <span className="text-xs font-bold tracking-[0.2em] text-[#175CD3] uppercase">
                For Employers
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1F35]">
                Looking for the Right Talent?
              </h2>
              <p className="mt-2 mb-8 text-sm text-[#475569]">
                Tell us about your hiring requirements and explore staffing solutions aligned with
                your business needs.
              </p>
              <EmployerEnquiryForm />
            </div>

            {/* Candidate CTA */}
            <div
              id="submit-resume"
              className="rounded-2xl border border-[#DCE4ED] bg-white p-8 shadow-sm sm:p-10"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
                For Job Seekers
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#0B1F35]">
                Ready for Your Next Chapter?
              </h2>
              <p className="mt-2 mb-8 text-sm text-[#475569]">
                Share your professional experience and career preferences with HAVTREX LLC.
              </p>
              <ResumeSubmissionForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
