import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';

const employerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  companyName: z.string().min(2, 'Company name is required'),
  businessEmail: z.string().email('Please enter a valid business email'),
  phoneNumber: z.string().min(7, 'Please enter a valid phone number'),
  jobTitle: z.string().min(2, 'Job title or requirement is required'),
  engagementType: z.enum(['Contract Staffing', 'Full-Time Recruitment', '1099 Engagement'], {
    errorMap: () => ({ message: 'Please select an engagement type' }),
  }),
  positionsCount: z.string().min(1, 'Number of positions is required'),
  location: z.string().min(2, 'Location is required'),
  expectedStartDate: z.string().optional(),
  additionalRequirements: z.string().optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the privacy policy to submit' }),
  }),
});

export default function EmployerEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(employerSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#00B8A9]/40 bg-[#E4F7F5]/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#00B8A9]" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B1F35]">
          Talent Request Received
        </h3>
        <p className="mt-2 text-sm text-[#475569]">
          Thank you for contacting HAVTREX LLC. Our team will review your hiring requirements and
          follow up promptly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-md bg-[#0B1F35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Full Name *
          </label>
          <input
            type="text"
            {...register('fullName')}
            placeholder="Jane Doe"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Company Name *
          </label>
          <input
            type="text"
            {...register('companyName')}
            placeholder="Acme Corporation"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Business Email *
          </label>
          <input
            type="email"
            {...register('businessEmail')}
            placeholder="jane.doe@company.com"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-red-600">{errors.businessEmail.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Phone Number *
          </label>
          <input
            type="tel"
            {...register('phoneNumber')}
            placeholder="(555) 123-4567"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Job Title or Requirement *
          </label>
          <input
            type="text"
            {...register('jobTitle')}
            placeholder="e.g., Senior Software Engineer"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.jobTitle && (
            <p className="mt-1 text-xs text-red-600">{errors.jobTitle.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Engagement Type *
          </label>
          <select
            {...register('engagementType')}
            defaultValue=""
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          >
            <option value="" disabled>
              Select engagement type
            </option>
            <option value="Contract Staffing">Contract Staffing</option>
            <option value="Full-Time Recruitment">Full-Time Recruitment</option>
            <option value="1099 Engagement">1099 Engagement</option>
          </select>
          {errors.engagementType && (
            <p className="mt-1 text-xs text-red-600">{errors.engagementType.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Number of Positions *
          </label>
          <input
            type="number"
            min="1"
            {...register('positionsCount')}
            placeholder="1"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.positionsCount && (
            <p className="mt-1 text-xs text-red-600">{errors.positionsCount.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Location *
          </label>
          <input
            type="text"
            {...register('location')}
            placeholder="New Jersey / Hybrid / Remote"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Expected Start Date
          </label>
          <input
            type="date"
            {...register('expectedStartDate')}
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Additional Requirements
          </label>
          <textarea
            rows={4}
            {...register('additionalRequirements')}
            placeholder="Share key skills, project scope, or timeline details..."
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="employer-privacy"
          type="checkbox"
          {...register('privacyConsent')}
          className="mt-1 h-4 w-4 rounded border-[#DCE4ED] text-[#175CD3] focus:ring-[#175CD3]"
        />
        <label htmlFor="employer-privacy" className="text-xs leading-relaxed text-[#475569]">
          I agree to HAVTREX LLC processing this enquiry in accordance with the Privacy Policy. *
        </label>
      </div>
      {errors.privacyConsent && (
        <p className="text-xs text-red-600">{errors.privacyConsent.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#175CD3] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-all hover:bg-[#0B1F35] disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? 'Submitting...' : 'Request Talent'}
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
