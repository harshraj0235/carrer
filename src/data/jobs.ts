// Job data models and sample data
export interface Job {
  id: string;
  title: string;
  slug: string;
  company: string;
  companySlug: string;
  companyLogo: string;
  location: string;
  jobType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship' | 'Remote' | 'Walk-In';
  experienceLevel: 'Fresher' | '1-3 Years' | '3-5 Years' | '5-10 Years' | '10+ Years';
  salaryRange: string;
  category: string;
  categorySlug: string;
  tags: string[];
  description: string;
  requirements: string[];
  responsibilities: string[];
  applyLink: string;
  postedDate: string;
  deadline: string;
  isActive: boolean;
  isFeatured: boolean;
  vacancies: number;
  views: number;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo: string;
  industry: string;
  about: string;
  website: string;
  headquarters: string;
  employeeCount: string;
  founded: string;
  openPositions: number;
  rating: number;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  jobCount: number;
  color: string;
  gradient: string;
}

// ─── Categories ───────────────────────────────────────────────
export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Computer Science & IT',
    slug: 'computer-science-it',
    icon: '💻',
    description: 'Software development, web development, app development, DevOps, cloud computing, and IT support roles.',
    jobCount: 1245,
    color: '#6366f1',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    id: 'cat-2',
    name: 'Data Science & AI',
    slug: 'data-science-ai',
    icon: '🤖',
    description: 'Machine learning, artificial intelligence, data analytics, deep learning, and NLP roles.',
    jobCount: 842,
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-fuchsia-600',
  },
  {
    id: 'cat-3',
    name: 'Government Jobs',
    slug: 'government-jobs',
    icon: '🏛️',
    description: 'SSC, UPSC, Banking, Railway, Defence, State PSC, and other government sector jobs.',
    jobCount: 2100,
    color: '#059669',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'cat-4',
    name: 'Banking & Finance',
    slug: 'banking-finance',
    icon: '🏦',
    description: 'Banking, insurance, financial services, accounting, and investment banking roles.',
    jobCount: 956,
    color: '#0891b2',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'cat-5',
    name: 'Marketing & Sales',
    slug: 'marketing-sales',
    icon: '📈',
    description: 'Digital marketing, SEO, content marketing, brand management, sales, and business development.',
    jobCount: 734,
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'cat-6',
    name: 'Engineering',
    slug: 'engineering',
    icon: '⚙️',
    description: 'Mechanical, civil, electrical, electronics, chemical, and production engineering roles.',
    jobCount: 1120,
    color: '#ef4444',
    gradient: 'from-red-500 to-rose-600',
  },
  {
    id: 'cat-7',
    name: 'Healthcare & Pharma',
    slug: 'healthcare-pharma',
    icon: '🏥',
    description: 'Doctors, nurses, pharmacists, medical researchers, and healthcare administration roles.',
    jobCount: 567,
    color: '#10b981',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 'cat-8',
    name: 'Teaching & Education',
    slug: 'teaching-education',
    icon: '📚',
    description: 'School teachers, college professors, tutors, education consultants, and EdTech roles.',
    jobCount: 489,
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'cat-9',
    name: 'Design & Creative',
    slug: 'design-creative',
    icon: '🎨',
    description: 'UI/UX design, graphic design, video editing, content creation, and animation roles.',
    jobCount: 378,
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 'cat-10',
    name: 'Human Resources',
    slug: 'human-resources',
    icon: '👥',
    description: 'HR management, recruitment, talent acquisition, payroll, and employee engagement roles.',
    jobCount: 290,
    color: '#14b8a6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'cat-11',
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    icon: '🔒',
    description: 'Information security, ethical hacking, penetration testing, SOC analyst, and security engineering.',
    jobCount: 412,
    color: '#7c3aed',
    gradient: 'from-purple-600 to-indigo-700',
  },
  {
    id: 'cat-12',
    name: 'Cloud & DevOps',
    slug: 'cloud-devops',
    icon: '☁️',
    description: 'AWS, Azure, GCP, Kubernetes, Docker, CI/CD, and infrastructure automation roles.',
    jobCount: 623,
    color: '#0ea5e9',
    gradient: 'from-sky-500 to-blue-600',
  },
];

// ─── Companies ────────────────────────────────────────────────
export const companies: Company[] = [
  {
    id: 'comp-1',
    name: 'Tata Consultancy Services',
    slug: 'tcs',
    logo: '/companies/tcs.svg',
    industry: 'IT Services',
    about: 'TCS is an Indian multinational information technology services and consulting company headquartered in Mumbai. It is part of the Tata Group and operates in 150 locations across 46 countries.',
    website: 'https://www.tcs.com',
    headquarters: 'Mumbai, Maharashtra',
    employeeCount: '6,00,000+',
    founded: '1968',
    openPositions: 245,
    rating: 3.8,
    color: '#1a1a2e',
  },
  {
    id: 'comp-2',
    name: 'Infosys',
    slug: 'infosys',
    logo: '/companies/infosys.svg',
    industry: 'IT Services',
    about: 'Infosys Limited is an Indian multinational corporation that provides business consulting, information technology and outsourcing services. Headquartered in Bangalore.',
    website: 'https://www.infosys.com',
    headquarters: 'Bangalore, Karnataka',
    employeeCount: '3,50,000+',
    founded: '1981',
    openPositions: 189,
    rating: 3.9,
    color: '#007cc3',
  },
  {
    id: 'comp-3',
    name: 'Wipro',
    slug: 'wipro',
    logo: '/companies/wipro.svg',
    industry: 'IT Services',
    about: 'Wipro Limited is an Indian multinational corporation that provides information technology, consulting, and business process services.',
    website: 'https://www.wipro.com',
    headquarters: 'Bangalore, Karnataka',
    employeeCount: '2,50,000+',
    founded: '1945',
    openPositions: 156,
    rating: 3.7,
    color: '#44146A',
  },
  {
    id: 'comp-4',
    name: 'HCLTech',
    slug: 'hcltech',
    logo: '/companies/hcl.svg',
    industry: 'IT Services',
    about: 'HCLTech is a global technology company delivering industry-leading capabilities centered around digital, engineering, and cloud.',
    website: 'https://www.hcltech.com',
    headquarters: 'Noida, Uttar Pradesh',
    employeeCount: '2,25,000+',
    founded: '1976',
    openPositions: 134,
    rating: 3.6,
    color: '#0078D4',
  },
  {
    id: 'comp-5',
    name: 'Google India',
    slug: 'google-india',
    logo: '/companies/google.svg',
    industry: 'Technology',
    about: 'Google LLC is an American multinational technology company that focuses on search engine technology, online advertising, cloud computing, and AI.',
    website: 'https://careers.google.com',
    headquarters: 'Bangalore & Hyderabad',
    employeeCount: '10,000+ (India)',
    founded: '1998',
    openPositions: 67,
    rating: 4.5,
    color: '#4285F4',
  },
  {
    id: 'comp-6',
    name: 'Microsoft India',
    slug: 'microsoft-india',
    logo: '/companies/microsoft.svg',
    industry: 'Technology',
    about: 'Microsoft India is the Indian subsidiary of Microsoft Corporation, with development centers in Hyderabad, Bangalore, Noida, and Pune.',
    website: 'https://careers.microsoft.com',
    headquarters: 'Hyderabad & Bangalore',
    employeeCount: '20,000+ (India)',
    founded: '1988',
    openPositions: 89,
    rating: 4.4,
    color: '#00A4EF',
  },
  {
    id: 'comp-7',
    name: 'Amazon India',
    slug: 'amazon-india',
    logo: '/companies/amazon.svg',
    industry: 'E-Commerce & Technology',
    about: 'Amazon India is the Indian arm of Amazon.com with operations in e-commerce, cloud computing (AWS), and digital entertainment.',
    website: 'https://www.amazon.jobs',
    headquarters: 'Bangalore, Karnataka',
    employeeCount: '1,00,000+ (India)',
    founded: '2013 (India)',
    openPositions: 112,
    rating: 4.1,
    color: '#FF9900',
  },
  {
    id: 'comp-8',
    name: 'Reliance Industries',
    slug: 'reliance',
    logo: '/companies/reliance.svg',
    industry: 'Conglomerate',
    about: 'Reliance Industries Limited is an Indian multinational conglomerate, with businesses in energy, petrochemicals, textiles, retail, and telecommunications.',
    website: 'https://www.ril.com',
    headquarters: 'Mumbai, Maharashtra',
    employeeCount: '3,50,000+',
    founded: '1966',
    openPositions: 198,
    rating: 3.9,
    color: '#003DA5',
  },
];

// ─── Sample Jobs ──────────────────────────────────────────────
export const sampleJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Software Engineer — Full Stack (React + Node.js)',
    slug: 'tcs-software-engineer-full-stack-2026',
    company: 'Tata Consultancy Services',
    companySlug: 'tcs',
    companyLogo: '/companies/tcs.svg',
    location: 'Mumbai, Bangalore, Hyderabad',
    jobType: 'Full-Time',
    experienceLevel: '1-3 Years',
    salaryRange: '₹6,00,000 – ₹12,00,000/year',
    category: 'Computer Science & IT',
    categorySlug: 'computer-science-it',
    tags: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'],
    description: 'TCS is hiring Full Stack Software Engineers to join our Digital Engineering team. You will work on cutting-edge web applications for global Fortune 500 clients. This is an excellent opportunity for engineers passionate about building scalable, high-performance applications using modern JavaScript frameworks.',
    requirements: [
      'B.Tech/B.E. in Computer Science, IT, or related field',
      '1-3 years of experience in full-stack web development',
      'Strong proficiency in React.js and Node.js',
      'Experience with TypeScript and REST APIs',
      'Knowledge of databases (MongoDB, PostgreSQL)',
      'Familiarity with cloud platforms (AWS/Azure/GCP)',
      'Good communication and teamwork skills',
    ],
    responsibilities: [
      'Design and develop web applications using React and Node.js',
      'Collaborate with cross-functional teams to define and ship features',
      'Write clean, maintainable, and testable code',
      'Participate in code reviews and technical discussions',
      'Optimize applications for performance and scalability',
      'Mentor junior developers and contribute to team growth',
    ],
    applyLink: 'https://www.tcs.com/careers',
    postedDate: '2026-06-01',
    deadline: '2026-06-30',
    isActive: true,
    isFeatured: true,
    vacancies: 50,
    views: 12450,
  },
  {
    id: 'job-2',
    title: 'Data Scientist — Machine Learning & AI',
    slug: 'infosys-data-scientist-ml-ai-2026',
    company: 'Infosys',
    companySlug: 'infosys',
    companyLogo: '/companies/infosys.svg',
    location: 'Bangalore, Pune',
    jobType: 'Full-Time',
    experienceLevel: '3-5 Years',
    salaryRange: '₹15,00,000 – ₹28,00,000/year',
    category: 'Data Science & AI',
    categorySlug: 'data-science-ai',
    tags: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'NLP'],
    description: 'Infosys is looking for talented Data Scientists to join our AI & Automation division. You will design and implement machine learning models that drive business decisions for our enterprise clients across industries including BFSI, healthcare, and retail.',
    requirements: [
      'M.Tech/M.S. in Computer Science, Statistics, or related field',
      '3-5 years of experience in data science/ML',
      'Expertise in Python, TensorFlow/PyTorch',
      'Strong understanding of statistical modeling and ML algorithms',
      'Experience with NLP, computer vision, or recommendation systems',
      'Knowledge of big data technologies (Spark, Hadoop)',
      'Published research papers is a plus',
    ],
    responsibilities: [
      'Develop and deploy machine learning models at scale',
      'Analyze large datasets to extract actionable insights',
      'Collaborate with product teams to define ML use cases',
      'Build data pipelines and feature engineering frameworks',
      'Present findings to stakeholders and clients',
      'Stay current with latest ML/AI research and techniques',
    ],
    applyLink: 'https://www.infosys.com/careers',
    postedDate: '2026-06-02',
    deadline: '2026-07-15',
    isActive: true,
    isFeatured: true,
    vacancies: 25,
    views: 8920,
  },
  {
    id: 'job-3',
    title: 'SSC CGL 2026 — Combined Graduate Level Examination',
    slug: 'ssc-cgl-2026-notification',
    company: 'Staff Selection Commission',
    companySlug: 'ssc',
    companyLogo: '/companies/ssc.svg',
    location: 'All India',
    jobType: 'Full-Time',
    experienceLevel: 'Fresher',
    salaryRange: '₹25,500 – ₹81,100/month (Level 4-7)',
    category: 'Government Jobs',
    categorySlug: 'government-jobs',
    tags: ['SSC', 'Government', 'CGL', 'Group B', 'Group C'],
    description: 'Staff Selection Commission (SSC) has released the official notification for Combined Graduate Level (CGL) Examination 2026. This exam is conducted for recruitment to various Group B and Group C posts in ministries, departments, and organizations of the Government of India.',
    requirements: [
      'Bachelor\'s Degree from a recognized university',
      'Age limit: 18-32 years (varies by post)',
      'Indian Citizenship',
      'No experience required (fresher eligible)',
      'Computer proficiency required for some posts',
    ],
    responsibilities: [
      'Income Tax Inspector',
      'Auditor (CAG, CGDA, CGA)',
      'Assistant Section Officer (CSS/MEA)',
      'Sub Inspector (CBI/NIA)',
      'Statistical Investigator',
      'Assistant Audit Officer',
    ],
    applyLink: 'https://ssc.nic.in',
    postedDate: '2026-06-01',
    deadline: '2026-07-31',
    isActive: true,
    isFeatured: true,
    vacancies: 14582,
    views: 45670,
  },
  {
    id: 'job-4',
    title: 'SDE-II — Backend Engineering (Java/Kotlin)',
    slug: 'amazon-sde2-backend-2026',
    company: 'Amazon India',
    companySlug: 'amazon-india',
    companyLogo: '/companies/amazon.svg',
    location: 'Bangalore, Hyderabad',
    jobType: 'Full-Time',
    experienceLevel: '3-5 Years',
    salaryRange: '₹30,00,000 – ₹55,00,000/year',
    category: 'Computer Science & IT',
    categorySlug: 'computer-science-it',
    tags: ['Java', 'Kotlin', 'AWS', 'Microservices', 'System Design'],
    description: 'Amazon is hiring SDE-II engineers for our core platform services team. You will own and build large-scale distributed systems that power Amazon\'s retail, logistics, and cloud operations serving hundreds of millions of customers.',
    requirements: [
      'B.Tech/M.Tech in Computer Science or related field',
      '3-5 years of professional software development experience',
      'Proficiency in Java or Kotlin',
      'Strong understanding of data structures and algorithms',
      'Experience with distributed systems and microservices',
      'Knowledge of AWS services',
      'Experience with system design and architectural patterns',
    ],
    responsibilities: [
      'Design and build large-scale distributed systems',
      'Own end-to-end development lifecycle',
      'Drive technical design reviews and code reviews',
      'Optimize systems for performance, reliability, and scalability',
      'Mentor junior engineers and raise the team\'s technical bar',
      'Participate in on-call rotations',
    ],
    applyLink: 'https://www.amazon.jobs/en/locations/india',
    postedDate: '2026-06-02',
    deadline: '2026-06-25',
    isActive: true,
    isFeatured: true,
    vacancies: 15,
    views: 22340,
  },
  {
    id: 'job-5',
    title: 'Cloud Solutions Architect — AWS/Azure',
    slug: 'wipro-cloud-architect-2026',
    company: 'Wipro',
    companySlug: 'wipro',
    companyLogo: '/companies/wipro.svg',
    location: 'Bangalore, Pune, Hyderabad',
    jobType: 'Full-Time',
    experienceLevel: '5-10 Years',
    salaryRange: '₹20,00,000 – ₹40,00,000/year',
    category: 'Cloud & DevOps',
    categorySlug: 'cloud-devops',
    tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Cloud Migration'],
    description: 'Wipro is seeking experienced Cloud Solutions Architects to lead cloud transformation initiatives for our enterprise clients. You will design cloud architectures, lead migration projects, and ensure best practices in security, cost optimization, and performance.',
    requirements: [
      'B.Tech/M.Tech in Computer Science or related field',
      '5-10 years of experience in IT with 3+ years in cloud',
      'AWS Solutions Architect or Azure Architect certification',
      'Hands-on experience with Kubernetes and Docker',
      'Infrastructure as Code (Terraform, CloudFormation)',
      'Strong knowledge of networking and security',
      'Excellent communication and client-facing skills',
    ],
    responsibilities: [
      'Design and implement cloud solutions for enterprise clients',
      'Lead cloud migration and modernization projects',
      'Create architecture blueprints and technical documentation',
      'Conduct technical workshops and training sessions',
      'Optimize cloud costs and ensure compliance',
      'Stay updated with latest cloud technologies and trends',
    ],
    applyLink: 'https://careers.wipro.com',
    postedDate: '2026-05-30',
    deadline: '2026-06-20',
    isActive: true,
    isFeatured: false,
    vacancies: 30,
    views: 6780,
  },
  {
    id: 'job-6',
    title: 'IBPS PO 2026 — Probationary Officer Recruitment',
    slug: 'ibps-po-2026-recruitment',
    company: 'IBPS',
    companySlug: 'ibps',
    companyLogo: '/companies/ibps.svg',
    location: 'All India',
    jobType: 'Full-Time',
    experienceLevel: 'Fresher',
    salaryRange: '₹36,000 – ₹63,840/month',
    category: 'Banking & Finance',
    categorySlug: 'banking-finance',
    tags: ['Banking', 'PO', 'IBPS', 'Government', 'Finance'],
    description: 'Institute of Banking Personnel Selection (IBPS) has announced the recruitment for Probationary Officers (PO) in participating public sector banks across India for the year 2026. This is one of the most sought-after banking jobs in India.',
    requirements: [
      'Bachelor\'s Degree from a recognized university (any discipline)',
      'Age limit: 20-30 years',
      'Indian Citizenship or Nepali/Bhutanese subject',
      'Basic computer literacy',
      'Valid score in IBPS PO Prelims & Mains',
    ],
    responsibilities: [
      'Customer relationship management',
      'Banking operations and transactions',
      'Loan processing and documentation',
      'Financial advisory to customers',
      'Branch administration and compliance',
      'Digital banking initiatives',
    ],
    applyLink: 'https://www.ibps.in',
    postedDate: '2026-06-01',
    deadline: '2026-07-20',
    isActive: true,
    isFeatured: true,
    vacancies: 8432,
    views: 34560,
  },
  {
    id: 'job-7',
    title: 'Digital Marketing Manager — SEO & Growth',
    slug: 'reliance-digital-marketing-manager-2026',
    company: 'Reliance Industries',
    companySlug: 'reliance',
    companyLogo: '/companies/reliance.svg',
    location: 'Mumbai',
    jobType: 'Full-Time',
    experienceLevel: '3-5 Years',
    salaryRange: '₹12,00,000 – ₹22,00,000/year',
    category: 'Marketing & Sales',
    categorySlug: 'marketing-sales',
    tags: ['SEO', 'SEM', 'Google Ads', 'Content Marketing', 'Analytics'],
    description: 'Reliance is hiring a Digital Marketing Manager to lead our online growth strategy across Jio, Retail, and other digital platforms. This role requires deep expertise in SEO, paid advertising, and data-driven marketing campaigns.',
    requirements: [
      'MBA in Marketing or equivalent',
      '3-5 years of digital marketing experience',
      'Expertise in SEO, SEM, Google Ads, Facebook Ads',
      'Proficiency in Google Analytics, Search Console, SEMrush',
      'Experience with content marketing and email marketing',
      'Strong analytical and project management skills',
    ],
    responsibilities: [
      'Develop and execute digital marketing strategy',
      'Manage SEO and paid advertising campaigns',
      'Analyze performance metrics and optimize ROI',
      'Collaborate with content and design teams',
      'Lead social media marketing initiatives',
      'Report on key performance indicators to leadership',
    ],
    applyLink: 'https://careers.ril.com',
    postedDate: '2026-05-29',
    deadline: '2026-06-15',
    isActive: true,
    isFeatured: false,
    vacancies: 5,
    views: 4230,
  },
  {
    id: 'job-8',
    title: 'UI/UX Designer — Product Design',
    slug: 'google-uiux-designer-2026',
    company: 'Google India',
    companySlug: 'google-india',
    companyLogo: '/companies/google.svg',
    location: 'Bangalore',
    jobType: 'Full-Time',
    experienceLevel: '3-5 Years',
    salaryRange: '₹25,00,000 – ₹50,00,000/year',
    category: 'Design & Creative',
    categorySlug: 'design-creative',
    tags: ['Figma', 'UI/UX', 'Product Design', 'Design Systems', 'Prototyping'],
    description: 'Google India is looking for a talented UI/UX Designer to join our product design team. You will create beautiful, intuitive experiences for products used by billions of people worldwide.',
    requirements: [
      'Bachelor\'s/Master\'s in Design, HCI, or related field',
      '3-5 years of professional UI/UX design experience',
      'Strong portfolio showcasing product design work',
      'Expertise in Figma, Sketch, or similar tools',
      'Understanding of design systems and component libraries',
      'Experience with user research and usability testing',
      'Knowledge of accessibility standards',
    ],
    responsibilities: [
      'Design user interfaces for Google products',
      'Conduct user research and usability studies',
      'Create wireframes, prototypes, and high-fidelity mockups',
      'Collaborate with engineers and product managers',
      'Contribute to and maintain design systems',
      'Present design rationale to stakeholders',
    ],
    applyLink: 'https://careers.google.com',
    postedDate: '2026-06-02',
    deadline: '2026-07-01',
    isActive: true,
    isFeatured: true,
    vacancies: 8,
    views: 18900,
  },
  {
    id: 'job-9',
    title: 'Cybersecurity Analyst — SOC Operations',
    slug: 'hcltech-cybersecurity-analyst-2026',
    company: 'HCLTech',
    companySlug: 'hcltech',
    companyLogo: '/companies/hcl.svg',
    location: 'Noida, Chennai',
    jobType: 'Full-Time',
    experienceLevel: '1-3 Years',
    salaryRange: '₹8,00,000 – ₹16,00,000/year',
    category: 'Cybersecurity',
    categorySlug: 'cybersecurity',
    tags: ['SIEM', 'SOC', 'Incident Response', 'Threat Analysis', 'Splunk'],
    description: 'HCLTech is hiring Cybersecurity Analysts for our Security Operations Center (SOC). You will monitor, detect, and respond to security incidents, protecting our clients\' digital infrastructure from cyber threats.',
    requirements: [
      'B.Tech in Computer Science/IT or related field',
      '1-3 years of experience in cybersecurity',
      'Knowledge of SIEM tools (Splunk, QRadar, Sentinel)',
      'Understanding of network security and firewalls',
      'Familiarity with MITRE ATT&CK framework',
      'CEH, CompTIA Security+, or equivalent certification preferred',
    ],
    responsibilities: [
      'Monitor security alerts and events in real-time',
      'Investigate and respond to security incidents',
      'Conduct threat analysis and vulnerability assessments',
      'Create incident reports and security documentation',
      'Develop and improve SOC processes and playbooks',
      'Coordinate with client security teams',
    ],
    applyLink: 'https://www.hcltech.com/careers',
    postedDate: '2026-06-01',
    deadline: '2026-06-28',
    isActive: true,
    isFeatured: false,
    vacancies: 40,
    views: 5670,
  },
  {
    id: 'job-10',
    title: 'Fresher Software Engineer — Campus Hiring 2026',
    slug: 'microsoft-fresher-swe-campus-2026',
    company: 'Microsoft India',
    companySlug: 'microsoft-india',
    companyLogo: '/companies/microsoft.svg',
    location: 'Hyderabad, Bangalore, Noida',
    jobType: 'Full-Time',
    experienceLevel: 'Fresher',
    salaryRange: '₹18,00,000 – ₹25,00,000/year (CTC)',
    category: 'Computer Science & IT',
    categorySlug: 'computer-science-it',
    tags: ['C#', '.NET', 'Azure', 'DSA', 'Freshers'],
    description: 'Microsoft India is inviting applications from 2026 batch graduates for the Software Engineer role. Join one of the world\'s most innovative companies and work on products used by billions, including Office 365, Azure, Teams, and Windows.',
    requirements: [
      'B.Tech/B.E./M.Tech in Computer Science or related field (2026 batch)',
      'Strong fundamentals in Data Structures and Algorithms',
      'Proficiency in at least one programming language (C++, Java, Python, C#)',
      'Good problem-solving and analytical skills',
      'Knowledge of OOP concepts and design patterns',
      'CGPA 7.0 or above preferred',
    ],
    responsibilities: [
      'Develop features for Microsoft products and services',
      'Write high-quality, testable, and maintainable code',
      'Collaborate with cross-functional engineering teams',
      'Participate in design discussions and code reviews',
      'Learn and grow through mentorship programs',
      'Contribute to Microsoft\'s culture of inclusion and innovation',
    ],
    applyLink: 'https://careers.microsoft.com',
    postedDate: '2026-06-02',
    deadline: '2026-08-15',
    isActive: true,
    isFeatured: true,
    vacancies: 200,
    views: 67800,
  },
  {
    id: 'job-11',
    title: 'Mechanical Design Engineer — R&D',
    slug: 'tata-motors-mechanical-engineer-2026',
    company: 'Tata Motors',
    companySlug: 'tata-motors',
    companyLogo: '/companies/tata-motors.svg',
    location: 'Pune, Jamshedpur',
    jobType: 'Full-Time',
    experienceLevel: '1-3 Years',
    salaryRange: '₹5,00,000 – ₹10,00,000/year',
    category: 'Engineering',
    categorySlug: 'engineering',
    tags: ['AutoCAD', 'CATIA', 'SolidWorks', 'R&D', 'EV'],
    description: 'Tata Motors is hiring Mechanical Design Engineers for our R&D division focused on electric vehicle (EV) development. Work on next-generation vehicle design using cutting-edge CAD/CAE tools.',
    requirements: [
      'B.Tech/M.Tech in Mechanical Engineering',
      '1-3 years of experience in product design or R&D',
      'Proficiency in CATIA V5, AutoCAD, SolidWorks',
      'Knowledge of GD&T and manufacturing processes',
      'Experience with FEA/CFD tools is a plus',
      'Understanding of EV powertrain basics preferred',
    ],
    responsibilities: [
      'Design mechanical components and assemblies for EVs',
      'Perform CAD modeling and create detailed drawings',
      'Conduct design reviews and DFMEA',
      'Coordinate with manufacturing and testing teams',
      'Prepare technical documentation and BOMs',
      'Support prototyping and testing activities',
    ],
    applyLink: 'https://www.tatamotors.com/careers',
    postedDate: '2026-05-28',
    deadline: '2026-06-20',
    isActive: true,
    isFeatured: false,
    vacancies: 20,
    views: 3450,
  },
  {
    id: 'job-12',
    title: 'HR Business Partner — Tech Vertical',
    slug: 'infosys-hr-business-partner-2026',
    company: 'Infosys',
    companySlug: 'infosys',
    companyLogo: '/companies/infosys.svg',
    location: 'Bangalore',
    jobType: 'Full-Time',
    experienceLevel: '5-10 Years',
    salaryRange: '₹18,00,000 – ₹30,00,000/year',
    category: 'Human Resources',
    categorySlug: 'human-resources',
    tags: ['HRBP', 'Talent Management', 'Employee Engagement', 'People Analytics'],
    description: 'Infosys is looking for an experienced HR Business Partner to support our technology delivery teams. You will partner with business leaders to drive people strategy, talent development, and organizational effectiveness.',
    requirements: [
      'MBA in HR or equivalent qualification',
      '5-10 years of progressive HR experience',
      'Experience as HRBP in IT/technology companies',
      'Strong knowledge of employment laws and compliance',
      'Data-driven approach to people management',
      'Excellent stakeholder management skills',
    ],
    responsibilities: [
      'Partner with business leaders on people strategy',
      'Drive talent acquisition and retention initiatives',
      'Manage employee relations and conflict resolution',
      'Lead performance management and succession planning',
      'Implement employee engagement programs',
      'Analyze HR metrics and provide insights',
    ],
    applyLink: 'https://www.infosys.com/careers',
    postedDate: '2026-05-31',
    deadline: '2026-06-25',
    isActive: true,
    isFeatured: false,
    vacancies: 3,
    views: 2100,
  },
];

// ─── Blog Posts ────────────────────────────────────────────────
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorImage: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: string;
  views: number;
  isFeatured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'TCS Hiring 500+ Freshers in June 2026 — Complete Application Guide',
    slug: 'tcs-hiring-freshers-june-2026',
    excerpt: 'Tata Consultancy Services has announced a massive hiring drive for 2026 batch graduates. Here\'s everything you need to know about eligibility, application process, and interview preparation.',
    content: '',
    coverImage: '/blog/tcs-hiring.jpg',
    author: 'Rahul Sharma',
    authorImage: '/authors/rahul.jpg',
    category: 'Hiring Updates',
    tags: ['TCS', 'Freshers', 'Campus Hiring', 'IT Jobs'],
    publishedAt: '2026-06-02',
    readTime: '8 min read',
    views: 15600,
    isFeatured: true,
  },
  {
    id: 'blog-2',
    title: 'SSC CGL 2026 Notification — 14,582 Vacancies, Exam Pattern & Syllabus',
    slug: 'ssc-cgl-2026-notification-details',
    excerpt: 'SSC has released the official notification for CGL 2026 with over 14,000 vacancies. Get complete details about exam pattern, syllabus, important dates, and preparation strategy.',
    content: '',
    coverImage: '/blog/ssc-cgl.jpg',
    author: 'Priya Patel',
    authorImage: '/authors/priya.jpg',
    category: 'Government Jobs',
    tags: ['SSC', 'CGL', 'Government', 'Exam Notification'],
    publishedAt: '2026-06-01',
    readTime: '12 min read',
    views: 42300,
    isFeatured: true,
  },
  {
    id: 'blog-3',
    title: 'Top 50 TCS Interview Questions for Freshers 2026 (With Answers)',
    slug: 'tcs-interview-questions-freshers-2026',
    excerpt: 'Preparing for TCS interview? Here are the top 50 most-asked interview questions with detailed answers covering aptitude, technical, and HR rounds.',
    content: '',
    coverImage: '/blog/interview-prep.jpg',
    author: 'Amit Kumar',
    authorImage: '/authors/amit.jpg',
    category: 'Interview Preparation',
    tags: ['TCS', 'Interview', 'Freshers', 'Preparation'],
    publishedAt: '2026-05-30',
    readTime: '15 min read',
    views: 28900,
    isFeatured: false,
  },
  {
    id: 'blog-4',
    title: 'Software Engineer Salary Comparison: TCS vs Infosys vs Wipro vs HCL (2026)',
    slug: 'software-engineer-salary-comparison-2026',
    excerpt: 'Detailed salary comparison for software engineers across India\'s top IT companies. Compare CTC, in-hand salary, bonuses, and career growth prospects.',
    content: '',
    coverImage: '/blog/salary-compare.jpg',
    author: 'Sneha Verma',
    authorImage: '/authors/sneha.jpg',
    category: 'Salary Insights',
    tags: ['Salary', 'TCS', 'Infosys', 'Wipro', 'HCL'],
    publishedAt: '2026-05-28',
    readTime: '10 min read',
    views: 19400,
    isFeatured: true,
  },
  {
    id: 'blog-5',
    title: 'Walk-In Interviews in Bangalore This Week — June 2026',
    slug: 'walk-in-interviews-bangalore-june-2026',
    excerpt: 'List of all walk-in interview opportunities in Bangalore for the first week of June 2026. Companies hiring across IT, marketing, sales, and operations.',
    content: '',
    coverImage: '/blog/walkin.jpg',
    author: 'Rahul Sharma',
    authorImage: '/authors/rahul.jpg',
    category: 'Walk-In Interviews',
    tags: ['Walk-In', 'Bangalore', 'Interviews', 'Jobs'],
    publishedAt: '2026-06-02',
    readTime: '6 min read',
    views: 8700,
    isFeatured: false,
  },
  {
    id: 'blog-6',
    title: 'Top 10 Highest Paying IT Companies in India 2026 — Complete Guide',
    slug: 'highest-paying-it-companies-india-2026',
    excerpt: 'Which IT companies pay the most in India? We\'ve analyzed salaries across 50+ companies to bring you the definitive list of highest paying tech employers in 2026.',
    content: '',
    coverImage: '/blog/top-companies.jpg',
    author: 'Priya Patel',
    authorImage: '/authors/priya.jpg',
    category: 'Career Advice',
    tags: ['Salary', 'IT Companies', 'India', 'Career'],
    publishedAt: '2026-05-25',
    readTime: '11 min read',
    views: 35200,
    isFeatured: true,
  },
];

// ─── Helper Functions ─────────────────────────────────────────
export function getJobsByCategory(categorySlug: string): Job[] {
  return sampleJobs.filter(job => job.categorySlug === categorySlug);
}

export function getJobBySlug(slug: string): Job | undefined {
  return sampleJobs.find(job => job.slug === slug);
}

export function getFeaturedJobs(): Job[] {
  return sampleJobs.filter(job => job.isFeatured);
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find(company => company.slug === slug);
}

export function getJobsByCompany(companySlug: string): Job[] {
  return sampleJobs.filter(job => job.companySlug === companySlug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getFeaturedBlogs(): BlogPost[] {
  return blogPosts.filter(post => post.isFeatured);
}

export function formatSalary(salary: string): string {
  return salary;
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}
