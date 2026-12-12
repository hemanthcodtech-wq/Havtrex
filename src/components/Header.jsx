import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';
import { STAFFING_SOLUTIONS } from '../data/siteData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !megaOpen;

  const mainLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Staffing Solutions', to: '/solutions', hasMega: true },
    { label: 'Industries', to: '/industries' },
    { label: 'Careers', to: '/jobs' },
    { label: 'Contact Us', to: '/contact' },
  ];

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent text-white'
          : 'bg-white/95 backdrop-blur-md text-[#0B1F35] border-b border-[#DCE4ED] shadow-xs'
      }`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/* Top Utility Navigation */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          isTransparent ? 'border-white/15 bg-[#071421]/30' : 'border-[#DCE4ED] bg-[#F2F6FA]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs font-nav">
          <div className="flex items-center gap-6">
            <Link
              to="/employers"
              className={`transition-colors hover:text-[#00B8A9] ${
                isTransparent ? 'text-white/85' : 'text-[#475569]'
              }`}
            >
              For Employers
            </Link>
            <Link
              to="/job-seekers"
              className={`transition-colors hover:text-[#00B8A9] ${
                isTransparent ? 'text-white/85' : 'text-[#475569]'
              }`}
            >
              For Job Seekers
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <span
              className={`inline-flex items-center gap-1.5 ${
                isTransparent ? 'text-white/85' : 'text-[#475569]'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 text-[#00B8A9]" />
              New Jersey, USA
            </span>
            <Link
              to="/contact"
              className={`font-medium transition-colors hover:text-[#00B8A9] ${
                isTransparent ? 'text-white' : 'text-[#0B1F35]'
              }`}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <img
            src={logo}
            alt="HAVTREX LLC Logo"
            className="h-10 w-auto object-contain sm:h-11"
          />
          <div className="flex flex-col">
            <span className="font-heading text-lg font-extrabold tracking-[0.14em] leading-none">
              HAVTREX
            </span>
            <span
              className={`text-[10px] font-medium tracking-[0.2em] uppercase mt-0.5 ${
                isTransparent ? 'text-[#00B8A9]' : 'text-[#475569]'
              }`}
            >
              Workforce Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 font-nav text-sm font-medium">
          {mainLinks.map((item) =>
            item.hasMega ? (
              <div
                key={item.label}
                onMouseEnter={() => setMegaOpen(true)}
                className="relative py-2"
              >
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#00B8A9]"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      megaOpen ? 'rotate-180 text-[#00B8A9]' : ''
                    }`}
                  />
                </Link>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="relative py-2 transition-colors hover:text-[#00B8A9] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#00B8A9] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3 font-nav">
          <Link
            to="/jobs"
            className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-all ${
              isTransparent
                ? 'border border-white/30 text-white hover:bg-white/10'
                : 'border border-[#DCE4ED] text-[#0B1F35] hover:border-[#0B1F35]'
            }`}
          >
            Find a Job
          </Link>
          <Link
            to="/employers#request-talent"
            className="rounded-md bg-[#175CD3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0B1F35]"
          >
            Hire Talent
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden rounded-md p-2 focus:outline-none"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Animated Mega Menu for Staffing Solutions */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block border-t border-[#DCE4ED] bg-white text-[#0B1F35] shadow-xl"
          >
            <div className="mx-auto max-w-7xl px-6 py-8">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#00B8A9] uppercase">
                    Staffing Solutions
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1F35]">
                    Flexible Engagement Models Built Around Your Needs
                  </h3>
                </div>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#175CD3] hover:text-[#0B1F35]"
                >
                  View All Solutions <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {STAFFING_SOLUTIONS.map((sol) => (
                  <Link
                    key={sol.id}
                    to={sol.slug}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE4ED] bg-[#F2F6FA]/60 transition-all hover:border-[#00B8A9] hover:bg-white hover:shadow-md"
                  >
                    <div className="h-36 w-full overflow-hidden">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#00B8A9]">{sol.number}</span>
                        <ArrowRight className="h-4 w-4 text-[#475569] transition-transform group-hover:translate-x-1 group-hover:text-[#175CD3]" />
                      </div>
                      <h4 className="mt-1 font-heading text-base font-bold text-[#0B1F35]">
                        {sol.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569] line-clamp-2">
                        {sol.shortDesc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Animated Mobile Menu (outside header so backdrop-blur doesn't trap fixed positioning) */}
    </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[68px] z-50 flex flex-col justify-between overflow-y-auto bg-[#071421] px-6 py-8 text-white lg:hidden"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#00B8A9] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                New Jersey, United States
              </div>
              <nav className="flex flex-col space-y-4 font-heading text-2xl font-bold">
                {mainLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="border-b border-white/10 pb-3 transition-colors hover:text-[#00B8A9]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/employers"
                  className="border-b border-white/10 pb-3 text-lg font-medium text-white/80 hover:text-[#00B8A9]"
                >
                  For Employers
                </Link>
                <Link
                  to="/job-seekers"
                  className="border-b border-white/10 pb-3 text-lg font-medium text-white/80 hover:text-[#00B8A9]"
                >
                  For Job Seekers
                </Link>
              </nav>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                to="/employers#request-talent"
                className="flex items-center justify-center rounded-md bg-[#175CD3] px-5 py-3.5 text-center font-nav text-sm font-semibold text-white"
              >
                Hire Talent
              </Link>
              <Link
                to="/jobs"
                className="flex items-center justify-center rounded-md border border-white/25 px-5 py-3.5 text-center font-nav text-sm font-semibold text-white"
              >
                Find a Job
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
