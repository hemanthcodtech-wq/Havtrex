import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#071421] pb-16 text-white lg:pb-0">
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={logo} alt="HAVTREX LLC Logo" className="h-11 w-auto object-contain" />
              <div>
                <div className="font-heading text-xl font-extrabold tracking-[0.14em] text-white">
                  HAVTREX LLC
                </div>
                <div className="text-[11px] font-medium tracking-[0.18em] text-[#00B8A9] uppercase">
                  New Jersey, USA
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Connecting ambitious professionals with forward-thinking businesses through Contract
              Staffing, Full-Time Recruitment, and eligible 1099 Independent Contractor
              Engagements.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-white/70">
              <MapPin className="h-4 w-4 text-[#00B8A9]" />
              <span>New Jersey, United States</span>
            </div>
          </div>

          {/* Staffing Solutions */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#00B8A9] uppercase">
              Staffing Solutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  All Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/contract-staffing"
                  className="hover:text-white transition-colors"
                >
                  Contract Staffing
                </Link>
              </li>
              <li>
                <Link to="/solutions/full-time" className="hover:text-white transition-colors">
                  Full-Time Recruitment
                </Link>
              </li>
              <li>
                <Link to="/solutions/1099" className="hover:text-white transition-colors">
                  1099 Engagements
                </Link>
              </li>
            </ul>
          </div>

          {/* Employers & Candidates */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#00B8A9] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <Link to="/employers" className="hover:text-white transition-colors">
                  For Employers
                </Link>
              </li>
              <li>
                <Link to="/job-seekers" className="hover:text-white transition-colors">
                  For Job Seekers
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-white transition-colors">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#00B8A9] uppercase">
              Connect
            </h3>
            <p className="mt-4 text-sm text-white/75">
              Ready to discuss your hiring needs or career goals?
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00B8A9]"
            >
              Contact Our Team <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} HAVTREX LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized Subtle Decorative Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center font-heading text-[15vw] font-extrabold leading-none tracking-[0.08em] text-white/[0.03]"
      >
        HAVTREX
      </div>
    </footer>
  );
}
