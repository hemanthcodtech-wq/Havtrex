import SEO from '../components/SEO';

export default function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <div className="pt-32 pb-24">
      <SEO title={title} canonicalPath={isPrivacy ? '/privacy-policy' : '/terms'} />
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-heading text-4xl font-bold text-[#0B1F35]">{title}</h1>
        <p className="mt-6 text-sm leading-relaxed text-[#475569]">
          {isPrivacy
            ? 'HAVTREX LLC respects your privacy. Information submitted through our employer enquiry, resume submission, or contact forms is used solely to evaluate staffing requests, candidate qualifications, and business communications. We do not collect Social Security numbers, bank information, or government identity documents through our public forms.'
            : 'By accessing and using the HAVTREX LLC website, you agree to use the site for lawful purposes. Job opportunities, engagement models (Contract Staffing, Full-Time Recruitment, and 1099 Engagements), and staffing services are subject to applicable federal and state requirements and formal client agreements.'}
        </p>
      </div>
    </div>
  );
}
