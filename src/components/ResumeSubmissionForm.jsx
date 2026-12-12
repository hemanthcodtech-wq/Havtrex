import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Upload, FileText, ShieldCheck } from 'lucide-react';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const resumeSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  currentLocation: z.string().min(2, 'Current location is required'),
  professionalTitle: z.string().min(2, 'Professional title is required'),
  yearsOfExperience: z.string().min(1, 'Years of experience is required'),
  preferredEngagement: z.enum(['Contract Staffing', 'Full-Time', '1099 Independent Contractor', 'Any'], {
    errorMap: () => ({ message: 'Please select a preferred engagement type' }),
  }),
  preferredWorkLocation: z.string().min(2, 'Preferred work location is required'),
  workArrangement: z.enum(['Remote', 'Hybrid', 'On-site', 'Flexible'], {
    errorMap: () => ({ message: 'Please select a work arrangement preference' }),
  }),
  linkedinProfile: z.string().optional(),
  additionalInfo: z.string().optional(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the privacy consent to submit' }),
  }),
});

export default function ResumeSubmissionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resumeSchema),
  });

  const handleFileChange = (e) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }
    const isPdfOrDocx =
      ACCEPTED_TYPES.includes(file.type) ||
      /\.(pdf|docx)$/i.test(file.name);

    if (!isPdfOrDocx) {
      setFileError('Only PDF and DOCX files are accepted.');
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File size must be 5MB or less.');
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const onSubmit = async () => {
    if (!resumeFile) {
      setFileError('Please upload your resume (PDF or DOCX).');
      return;
    }
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    setResumeFile(null);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#00B8A9]/40 bg-[#E4F7F5]/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#00B8A9]" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B1F35]">
          Resume Submitted Successfully
        </h3>
        <p className="mt-2 text-sm text-[#475569]">
          Thank you for sharing your profile with HAVTREX LLC. We will reach out when relevant
          opportunities align with your experience.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-md bg-[#0B1F35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#175CD3] transition-colors"
        >
          Submit Another Profile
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
            placeholder="John Smith"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="john.smith@email.com"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Phone Number *
          </label>
          <input
            type="tel"
            {...register('phone')}
            placeholder="(555) 987-6543"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Current Location *
          </label>
          <input
            type="text"
            {...register('currentLocation')}
            placeholder="Newark, NJ"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.currentLocation && (
            <p className="mt-1 text-xs text-red-600">{errors.currentLocation.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Professional Title *
          </label>
          <input
            type="text"
            {...register('professionalTitle')}
            placeholder="e.g., Full-Stack Developer"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.professionalTitle && (
            <p className="mt-1 text-xs text-red-600">{errors.professionalTitle.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Years of Experience *
          </label>
          <input
            type="text"
            {...register('yearsOfExperience')}
            placeholder="e.g., 5 years"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.yearsOfExperience && (
            <p className="mt-1 text-xs text-red-600">{errors.yearsOfExperience.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Preferred Engagement Type *
          </label>
          <select
            {...register('preferredEngagement')}
            defaultValue=""
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          >
            <option value="" disabled>
              Select engagement type
            </option>
            <option value="Contract Staffing">Contract Staffing</option>
            <option value="Full-Time">Full-Time</option>
            <option value="1099 Independent Contractor">1099 Independent Contractor</option>
            <option value="Any">Open to Any</option>
          </select>
          {errors.preferredEngagement && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredEngagement.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Preferred Work Location *
          </label>
          <input
            type="text"
            {...register('preferredWorkLocation')}
            placeholder="New Jersey / Tri-State / Remote"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
          {errors.preferredWorkLocation && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredWorkLocation.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Remote / Hybrid / On-site Preference *
          </label>
          <select
            {...register('workArrangement')}
            defaultValue=""
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          >
            <option value="" disabled>
              Select preference
            </option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
            <option value="Flexible">Flexible</option>
          </select>
          {errors.workArrangement && (
            <p className="mt-1 text-xs text-red-600">{errors.workArrangement.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            LinkedIn Profile (Optional)
          </label>
          <input
            type="url"
            {...register('linkedinProfile')}
            placeholder="https://linkedin.com/in/username"
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
        </div>

        {/* Resume Upload */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Resume Upload (PDF or DOCX, max 5MB) *
          </label>
          <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#DCE4ED] bg-[#F2F6FA]/70 px-6 py-6 transition-colors hover:border-[#00B8A9] hover:bg-white">
            {resumeFile ? (
              <div className="flex items-center gap-2 text-sm font-medium text-[#0B1F35]">
                <FileText className="h-5 w-5 text-[#00B8A9]" />
                <span>{resumeFile.name}</span>
              </div>
            ) : (
              <>
                <Upload className="h-6 w-6 text-[#175CD3]" />
                <span className="mt-2 text-sm font-medium text-[#0B1F35]">
                  Click to upload your resume
                </span>
                <span className="mt-1 text-xs text-[#475569]">PDF or DOCX up to 5MB</span>
              </>
            )}
            <input
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
          {fileError && <p className="mt-1 text-xs text-red-600">{fileError}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#0B1F35]">
            Additional Information
          </label>
          <textarea
            rows={3}
            {...register('additionalInfo')}
            placeholder="Share availability, certifications, or career preferences..."
            className="mt-1.5 w-full rounded-md border border-[#DCE4ED] bg-white px-4 py-2.5 text-sm text-[#0B1F35] focus:border-[#175CD3] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-md bg-[#F2F6FA] px-3.5 py-2.5 text-xs text-[#475569]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#00B8A9]" />
        <span>
          For your security, please do not include Social Security numbers, bank details, or
          government identity documents.
        </span>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="candidate-privacy"
          type="checkbox"
          {...register('privacyConsent')}
          className="mt-1 h-4 w-4 rounded border-[#DCE4ED] text-[#175CD3] focus:ring-[#175CD3]"
        />
        <label htmlFor="candidate-privacy" className="text-xs leading-relaxed text-[#475569]">
          I agree to HAVTREX LLC storing and reviewing my resume in accordance with the Privacy
          Policy. *
        </label>
      </div>
      {errors.privacyConsent && (
        <p className="text-xs text-red-600">{errors.privacyConsent.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#00B8A9] px-6 py-3.5 font-nav text-sm font-semibold text-white transition-all hover:bg-[#0B1F35] disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Your Resume'}
      </button>
    </form>
  );
}
