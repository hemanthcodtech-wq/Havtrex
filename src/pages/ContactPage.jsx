import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  MapPin,
  CheckCircle2,
  Send,
  Briefcase,
  UserCheck,
  MessageSquare,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import SEO from '../components/SEO';
import heroAbout from '../assets/hero-about.jpg';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  companyName: z.string().optional(),
  enquiryType: z.enum([
    'I am looking to hire.',
    'I am looking for a job.',
    'General business enquiry.',
  ]),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Please enter a brief message'),
});

const ENQUIRY_OPTIONS = [
  {
    value: 'I am looking to hire.',
    title: 'I am looking to hire',
    desc: 'Discuss contract staffing, full-time recruitment, or 1099 engagements.',
    icon: Briefcase,
  },
  {
    value: 'I am looking for a job.',
    title: 'I am looking for a job',
    desc: 'Inquire about open roles, career preferences, or resume submission.',
    icon: UserCheck,
  },
  {
    value: 'General business enquiry.',
    title: 'General business enquiry',
    desc: 'Connect with our New Jersey team for partnerships or questions.',
    icon: MessageSquare,
  },
];

const CONTACT_FAQS = [
  {
    q: 'Where is HAVTREX LLC located?',
    a: 'HAVTREX LLC is based in New Jersey, United States. Exact office address, direct phone, and email details will be published once confirmed.',
  },
  {
    q: 'How should employers submit a hiring requirement?',
    a: 'You can select "I am looking to hire" on this page or use our dedicated Request Talent form on the Employers page.',
  },
  {
    q: 'How can candidates share their resume?',
    a: 'Candidates can submit their resume securely in PDF or DOCX format through our Job Seekers page.',
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      enquiryType: 'I am looking to hire.',
    },
  });

  const selectedEnquiry = watch('enquiryType');

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    reset();
  };

  return (
    <div className="pt-24">
      <SEO
        title="Contact Us"
        description="Get in touch with HAVTREX LLC in New Jersey, United States for staffing solutions, career opportunities, or general business enquiries."
        canonicalPath="/contact"
      />

      {/* Cinematic Hero */}
      <section className="relative overflow-hidden bg-[#071421] py-20 text-white lg:py-28">
        <img
          src={heroAbout}
          alt="HAVTREX LLC New Jersey corporate office"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <span className="text-xs font-bold tracking-[0.2em] text-[#00B8A9] uppercase">
            Contact Us
          </span>
          <h1 className="hero-display mt-4 font-heading font-extrabold">
            Let&apos;s Start a Conversation.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Whether you are building a high-performing team or exploring your next career move,
            HAVTREX LLC is ready to connect.
          </p>
        </div>
      </section>

      {/* Interactive Enquiry Cards */}
      <section className="border-b border-[#DCE4ED] bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ENQUIRY_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = selectedEnquiry === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setValue('enquiryType', opt.value)}
                  className={`flex flex-col items-start rounded-xl border p-6 text-left transition-all ${
                    active
                      ? 'border-[#00B8A9] bg-[#E4F7F5]/50 shadow-sm'
                      : 'border-[#DCE4ED] bg-[#F2F6FA]/50 hover:border-[#175CD3]/50'
                  }`}
                >
                  <Icon className={`h-6 w-6 ${active ? 'text-[#00B8A9]' : 'text-[#175CD3]'}`} />
                  <h2 className="mt-4 font-heading text-lg font-bold text-[#0B1F35]">
                    {opt.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F2F6FA] py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#DCE4ED] bg-white p-8">
              <span className="text-xs font-bold tracking-[0.18em] text-[#00B8A9] uppercase">
                Location
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1F35]">
                HAVTREX LLC
              </h2>
              <div className="mt-4 flex items-start gap-3 text-sm text-[#475569]">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#175CD3]" />
                <div>
                  <p className="font-semibold text-[#0B1F35]">New Jersey, United States</p>
                  <p className="mt-1 text-xs">
                    Direct phone, email, and office address will be published once confirmed.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 border-t border-[#DCE4ED] pt-6 text-sm text-[#475569]">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8A9]" />
                <div>
                  <p className="font-semibold text-[#0B1F35]">Responsive Communication</p>
                  <p className="mt-1 text-xs">
                    We review all employer and candidate enquiries promptly during standard US
                    Eastern business hours.
                  </p>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-6 overflow-hidden rounded-xl border border-[#DCE4ED]">
                <iframe
                  title="HAVTREX LLC — New Jersey, United States"
                  src="https://maps.google.com/maps?q=New+Jersey,+United+States&t=&z=8&ie=UTF8&iwloc=&output=embed"
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE4ED] bg-[#0B1F35] p-8 text-white">
              <h3 className="font-heading text-xl font-bold">Looking for a Specific Action?</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Use our dedicated forms for detailed hiring requirements or resume uploads.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  to="/employers#request-talent"
                  className="flex items-center justify-between rounded-md bg-[#175CD3] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00B8A9]"
                >
                  <span>Request Talent (Employers)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/job-seekers#submit-resume"
                  className="flex items-center justify-between rounded-md border border-white/25 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1F35]"
                >
                  <span>Submit Your Resume (Candidates)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE4ED] bg-white p-8 sm:p-10 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#00B8A9]" />
                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B1F35]">
                    Message Received
                  </h2>
                  <p className="mt-2 text-sm text-[#475569]">
                    Thank you for reaching out to HAVTREX LLC. Our team will respond as soon as
                    possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-md bg-[#0B1F35] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
                    Send Us a Message
                  </h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('fullName')}
                        className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                        Email *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        {...register('companyName')}
                        className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                      Enquiry Type *
                    </label>
                    <select
                      {...register('enquiryType')}
                      className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                    >
                      <option value="I am looking to hire.">I am looking to hire.</option>
                      <option value="I am looking for a job.">I am looking for a job.</option>
                      <option value="General business enquiry.">General business enquiry.</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                      Subject *
                    </label>
                    <input
                      type="text"
                      {...register('subject')}
                      className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      {...register('message')}
                      className="mt-1.5 w-full rounded-md border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#175CD3] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <ShieldCheck className="h-4 w-4 text-[#00B8A9]" />
                    <span>Your information is handled in accordance with our Privacy Policy.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-colors hover:bg-[#0B1F35]"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-2xl font-bold text-[#0B1F35]">
            Common Questions
          </h2>
          <div className="mt-6 space-y-4">
            {CONTACT_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#DCE4ED] bg-[#F2F6FA]/50 p-6">
                <h3 className="font-heading text-base font-bold text-[#0B1F35]">{faq.q}</h3>
                <p className="mt-2 text-sm text-[#475569]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
