import heroContract from '../assets/hero-contract.jpg';
import heroFulltime from '../assets/hero-fulltime.jpg';
import hero1099 from '../assets/hero-1099.jpg';

export const COMPANY_INFO = {
  name: 'HAVTREX LLC',
  location: 'New Jersey, United States',
  primaryTagline: 'Connecting Talent. Creating Possibilities.',
  supportingTagline: 'The Right Talent. The Right Opportunity. The Right Partnership.',
};

export const STAFFING_SOLUTIONS = [
  {
    id: 'contract-staffing',
    number: '01',
    title: 'Contract Staffing',
    slug: '/solutions/contract-staffing',
    shortDesc:
      'Connect businesses with professionals for temporary assignments, defined projects and changing workforce requirements.',
    subDesc:
      'Support project-based hiring, short-term assignments and specialized talent requirements.',
    cta: 'Explore Contract Staffing',
    image: heroContract,
    heroImage: heroContract,
    whoFor: [
      'Organizations managing seasonal demand, special initiatives, or interim coverage',
      'Project teams requiring specialized technical or operational skills for a defined period',
      'Professionals seeking flexible project-based assignments and diverse industry exposure',
    ],
    benefits: [
      'Agile workforce scaling aligned with project timelines and budgets',
      'Access to professionals for short-term and specialized assignments',
      'Clear communication and structured coordination throughout the engagement',
    ],
    employerConsiderations: [
      'Define project scope, expected duration, and required skill sets clearly upfront.',
      'Align on onboarding expectations, reporting structure, and work arrangement (on-site, hybrid, or remote).',
    ],
    candidateConsiderations: [
      'Understand assignment duration, project deliverables, and work arrangement expectations.',
      'Maintain open communication regarding availability and project milestones.',
    ],
    faqs: [
      {
        q: 'How does contract staffing support changing business needs?',
        a: 'Contract staffing allows businesses to bring in qualified professionals for defined projects, workload peaks, or interim coverage without committing to permanent headcount.',
      },
      {
        q: 'Can contract engagements be remote, hybrid, or on-site?',
        a: 'Yes, work arrangements depend on the employer’s operational requirements and the nature of the role.',
      },
    ],
  },
  {
    id: 'full-time',
    number: '02',
    title: 'Full-Time Recruitment',
    slug: '/solutions/full-time',
    shortDesc:
      'Help businesses identify candidates for permanent positions aligned with their long-term organizational needs.',
    subDesc:
      'Support candidate sourcing, screening, interview coordination and hiring communication, subject to the company’s confirmed process.',
    cta: 'Explore Full-Time Recruitment',
    image: heroFulltime,
    heroImage: heroFulltime,
    whoFor: [
      'Growing companies building core teams and long-term organizational capabilities',
      'Hiring managers seeking candidates aligned with both technical requirements and company culture',
      'Professionals looking for permanent career growth and long-term stability',
    ],
    benefits: [
      'Focused candidate sourcing and structured profile evaluation',
      'Streamlined interview coordination and transparent hiring communication',
      'Alignment with long-term organizational goals and team culture',
    ],
    employerConsiderations: [
      'Clarify role responsibilities, must-have qualifications, and long-term growth path.',
      'Establish a clear interview timeline to maintain candidate engagement.',
    ],
    candidateConsiderations: [
      'Evaluate long-term career alignment, organizational culture, and role expectations.',
      'Prepare to discuss past experience, problem-solving approach, and career goals.',
    ],
    faqs: [
      {
        q: 'What does HAVTREX LLC support during full-time recruitment?',
        a: 'We support candidate sourcing, initial screening, interview coordination, and ongoing hiring communication, tailored to the employer’s confirmed recruitment process.',
      },
      {
        q: 'Do you guarantee job placement for candidates?',
        a: 'No. Hiring decisions rest solely with the employer. We focus on presenting qualified candidates and facilitating transparent communication.',
      },
    ],
  },
  {
    id: '1099-engagements',
    number: '03',
    title: '1099 Engagements',
    slug: '/solutions/1099',
    shortDesc:
      'Facilitate eligible independent contractor engagements for businesses and professionals seeking project-based working arrangements.',
    subDesc:
      'Independent contractor classification must comply with applicable federal and state requirements.',
    cta: 'Explore 1099 Opportunities',
    image: hero1099,
    heroImage: hero1099,
    whoFor: [
      'Businesses engaging eligible independent contractors for specialized, project-based deliverables',
      'Independent professionals operating their own business entities or consulting practices',
    ],
    benefits: [
      'Facilitates project-based working arrangements for eligible independent contractors',
      'Supports clear scope-of-work alignment between businesses and independent professionals',
      'Respects independent contractor autonomy and applicable compliance standards',
    ],
    employerConsiderations: [
      '1099 independent contracting is not automatically equivalent to employment or ordinary contract staffing.',
      'Independent contractor classification must comply with applicable federal and state requirements. Employers should conduct appropriate legal or compliance review before structuring a role as 1099.',
    ],
    candidateConsiderations: [
      'Independent contractors operate independently and are responsible for their own tax obligations, insurance, and business compliance.',
      'Eligibility for 1099 engagements depends on the nature of the work and applicable federal and state criteria.',
    ],
    faqs: [
      {
        q: 'Is a 1099 engagement the same as W-2 contract staffing?',
        a: 'No. 1099 independent contracting is not automatically equivalent to employment or ordinary contract staffing. Classification depends on the working relationship and must comply with applicable federal and state requirements.',
      },
      {
        q: 'Does HAVTREX LLC determine tax or legal worker classification?',
        a: 'We do not promise eligibility, tax treatment, or worker classification without appropriate review. Both businesses and independent contractors should consult qualified legal or tax advisors as needed.',
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    name: 'Information Technology',
    slug: 'information-technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    desc: 'Infrastructure, cloud, cybersecurity, and enterprise IT operations.',
    overview: 'Supporting organizations with IT infrastructure, cloud administration, cybersecurity, and enterprise systems operations across contract, full-time, and eligible 1099 engagements.',
    roles: ['Systems Administrator', 'Cloud Infrastructure Engineer', 'Cybersecurity Analyst', 'IT Support Specialist'],
  },
  {
    name: 'Software Development',
    slug: 'software-development',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    desc: 'Full-stack engineering, mobile, DevOps, and product architecture.',
    overview: 'Connecting businesses with software engineers, DevOps specialists, and product developers for defined project sprints or permanent engineering teams.',
    roles: ['Full-Stack Developer', 'Frontend / React Engineer', 'DevOps Engineer', 'QA Automation Engineer'],
  },
  {
    name: 'Engineering',
    slug: 'engineering',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80',
    desc: 'Systems, mechanical, electrical, and industrial engineering.',
    overview: 'Facilitating talent connections for technical, manufacturing, and industrial engineering initiatives.',
    roles: ['Systems Engineer', 'Mechanical Engineer', 'Electrical Engineer', 'Quality & Process Engineer'],
  },
  {
    name: 'Healthcare',
    slug: 'healthcare',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    desc: 'Healthcare administration, clinical support, and health-tech.',
    overview: 'Supporting healthcare organizations and health-tech teams with operational, administrative, and technical professionals.',
    roles: ['Healthcare Operations Coordinator', 'Health-Tech Analyst', 'Clinical Support Specialist', 'Medical Billing & Coding'],
  },
  {
    name: 'Banking and Financial Services',
    slug: 'banking-financial-services',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    desc: 'Financial analysis, risk, compliance, and fintech operations.',
    overview: 'Helping financial institutions and fintech teams identify professionals across analysis, compliance, and operations.',
    roles: ['Financial Analyst', 'Risk & Compliance Specialist', 'Fintech Operations', 'Accounting & Audit Support'],
  },
  {
    name: 'Business Operations',
    slug: 'business-operations',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    desc: 'Project management, supply chain, and operational leadership.',
    overview: 'Connecting organizations with project managers, business analysts, and operations specialists to keep initiatives on track.',
    roles: ['Project Manager', 'Business Analyst', 'Supply Chain Coordinator', 'Operations Specialist'],
  },
  {
    name: 'Sales and Marketing',
    slug: 'sales-and-marketing',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    desc: 'B2B growth, account management, and digital strategy.',
    overview: 'Supporting revenue and brand teams with account managers, digital marketers, and B2B growth professionals.',
    roles: ['Account Executive', 'Digital Marketing Specialist', 'Client Success Manager', 'B2B Growth Coordinator'],
  },
  {
    name: 'Professional Services',
    slug: 'professional-services',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    desc: 'Consulting, human resources, legal support, and advisory.',
    overview: 'Providing flexible staffing support for consulting, human resources, and administrative advisory functions.',
    roles: ['HR & Talent Coordinator', 'Management Consultant', 'Legal Support / Paralegal', 'Executive Assistant'],
  },
];

export const COMPANY_VALUES = [
  {
    title: 'People-First Approach',
    desc: 'Every placement begins with understanding the individuals and teams behind the role.',
  },
  {
    title: 'Flexible Hiring Solutions',
    desc: 'Contract, full-time, and eligible 1099 models tailored to evolving business needs.',
  },
  {
    title: 'Transparent Communication',
    desc: 'Clear, honest updates for employers and candidates at every stage.',
  },
  {
    title: 'Quality-Focused Recruitment',
    desc: 'Thoughtful evaluation of skills, experience, and organizational alignment.',
  },
  {
    title: 'Professional Relationships',
    desc: 'Building lasting partnerships grounded in mutual respect and trust.',
  },
  {
    title: 'Adaptability',
    desc: 'Responsive to shifting market demands, timelines, and workforce structures.',
  },
  {
    title: 'Commitment to Long-Term Success',
    desc: 'Focused on meaningful connections that support sustainable growth.',
  },
];

export const RECRUITMENT_PROCESS = [
  {
    step: '01',
    title: 'Understand Requirements',
    desc: "Discuss the employer's business needs, job requirements and engagement preferences.",
  },
  {
    step: '02',
    title: 'Identify Talent',
    desc: 'Source relevant professionals based on skills and experience.',
  },
  {
    step: '03',
    title: 'Evaluate Candidates',
    desc: 'Review candidate profiles and assess alignment with the role.',
  },
  {
    step: '04',
    title: 'Coordinate Interviews',
    desc: 'Facilitate communication between employers and candidates.',
  },
  {
    step: '05',
    title: 'Finalize Engagement',
    desc: 'Support the selected hiring or contractor engagement process.',
  },
  {
    step: '06',
    title: 'Ongoing Communication',
    desc: 'Maintain professional communication as appropriate.',
  },
];

// Genuine active job openings only. Empty by default until populated from a verified database/CMS.
export const ACTIVE_JOBS = [];
