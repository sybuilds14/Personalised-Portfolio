export type ProjectCategory = 'all' | 'database' | 'interactive';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface JourneyItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  tag: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  impact: string;
  interactiveDemo: 'canteen-system' | 'gravity-flip' | 'clouds-decorators';
  span: 'featured' | 'standard';
  surface: 'dark' | 'light';
  story: {
    challenge: string;
    architecture: string;
    decisions: string[];
    outcomes: { metric: string; detail: string }[];
  };
}

export interface SkillDomain {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface StrengthItem {
  id: string;
  title: string;
  category: string;
  detail: string;
}

export const RESUME_DATA = {
  profile: {
    name: 'R. Sri Yunesh',
    shortName: 'R. Sri Yunesh',
    role: 'B.Tech Information Technology Student',
    badgeRole: 'B.Tech Information Technology Student · Internship Applicant',
    location: 'Chennai, Tamil Nadu',
    availability: 'Seeking a 2-Week Hands-On Internship',
    email: 'sriyunesh26@gmail.com',
    phone: '9003145018',
    resumePdfPath: '/assets/aistudio/Sri_Yunesh_Resume_7abce430.pdf',
    headline: 'Building dependable software from database logic to interactive web.',
    subheadline:
      'Information Technology student with basic-to-intermediate knowledge of C, Python, Java, and MySQL. Seeking a 2-week internship to gain hands-on industry exposure and apply programming skills in a real working environment.',
    heroImage: '/src/assets/images/hero_studio_portrait_1797264328574.jpg',
    heroImageAlt: 'Minimalist software developer studio workspace in soft morning light',
    education: {
      degree: 'B.Tech — Information Technology',
      institution: 'Rajalakshmi Engineering College, Chennai',
      location: 'Chennai, Tamil Nadu',
      notes:
        'Building core foundations across C, Python, Java, MySQL, JDBC connectivity, and user-centered software design.',
    },
    languagesKnown: ['Tamil', 'English'],
    areasOfInterest: [
      'Debugging and Testing',
      'Database Systems and Data Handling',
      'Understanding User Needs in Software',
    ],
    declaration:
      'I hereby declare that the information provided above is true to the best of my knowledge and belief.',
    socials: [
      {
        label: 'LinkedIn',
        handle: 'www.linkedin.com/in/sri-yunesh-0248803a6',
        href: 'https://www.linkedin.com/in/sri-yunesh-0248803a6',
      },
    ],
  },

  statistics: [
    {
      value: '3',
      label: 'Featured Projects',
      context: 'College Canteen Management System, Gravity Flip & Clouds Decorators',
    },
    {
      value: '4',
      label: 'Core Technologies',
      context: 'C, Python, Java & MySQL with JDBC database connectivity',
    },
    {
      value: '2 Weeks',
      label: 'Internship Availability',
      context: 'Ready for hands-on industry exposure in Chennai or remote',
    },
    {
      value: '2',
      label: 'Fluent Languages',
      context: 'Tamil & English · Composed, perceptive team collaborator',
    },
  ] satisfies MetricItem[],

  about: {
    title: 'Curiosity backed by clear fundamentals.',
    lead: 'As a B.Tech Information Technology student at Rajalakshmi Engineering College, Chennai, I focus on turning core programming concepts into practical, working applications.',
    narrative: [
      'My technical foundation spans C, Python, Java, and MySQL—with hands-on experience connecting Java applications directly to relational databases using JDBC. Beyond backend logic and stock-level validation, I enjoy prototyping interactive web experiences and games using modern tooling like Codex and StackBlitz.',
      'I am currently seeking a 2-week internship where I can contribute to real engineering workflows, sharpen my debugging and testing discipline, and learn directly from experienced software teams.',
    ],
    principles: [
      {
        index: '01',
        title: 'Debugging and Testing',
        description:
          'Tracing edge cases early—such as empty cart states or insufficient inventory—before they ever reach end users.',
      },
      {
        index: '02',
        title: 'Database Systems and Data Handling',
        description:
          'Structuring relational tables in MySQL and writing clean JDBC transactions so application state stays accurate after every action.',
      },
      {
        index: '03',
        title: 'Understanding User Needs in Software',
        description:
          'Designing clear flows—whether for a campus canteen counter, an arcade game mechanic, or a local brand website.',
      },
    ],
  },

  journey: [
    {
      id: 'edu-rec',
      role: 'B.Tech — Information Technology',
      organization: 'Rajalakshmi Engineering College',
      location: 'Chennai, Tamil Nadu',
      period: 'Undergraduate',
      tag: 'Core Academics & Applied Labs',
      summary:
        'Pursuing undergraduate engineering studies in Information Technology with a practical emphasis on programming fundamentals, relational databases, and software problem-solving.',
      highlights: [
        'Developed the College Canteen Management System in Java backed by MySQL and JDBC connectivity.',
        'Practicing structured programming, object-oriented principles, and algorithmic logic across C, Python, and Java.',
        'Actively seeking a 2-week industry internship to apply technical foundations in a real production environment.',
      ],
      stack: ['C', 'Python', 'Java', 'MySQL', 'JDBC'],
    },
    {
      id: 'proj-milestone-web',
      role: 'Web & Interactive Prototyping',
      organization: 'Independent Projects (Clouds Decorators & Gravity Flip)',
      location: 'Chennai, Tamil Nadu',
      period: 'Applied Practice',
      tag: 'Rapid Frontend & Game Logic',
      summary:
        'Expanded beyond classroom assignments by building interactive web applications and browser-based game mechanics using modern AI-assisted and cloud IDE workflows.',
      highlights: [
        'Built the Clouds Decorators website using Codex and StackBlitz to present decoration services with clean layout and responsive structure.',
        'Designed and implemented Gravity Flip, an interactive game centered on responsive gravity-inversion mechanics and obstacle timing.',
      ],
      stack: ['Codex', 'StackBlitz', 'Web Frontend', 'Game Logic'],
    },
  ] satisfies JourneyItem[],

  projects: [
    {
      id: 'proj-canteen',
      title: 'College Canteen Management System',
      kicker: 'Database Application · Resume Project',
      category: 'database',
      categoryLabel: 'Database & Java',
      year: 'Academic Project',
      role: 'Developer',
      summary:
        'Database-driven Java desktop application linked to MySQL via JDBC to manage canteen menus, cart billing, stock validation, and post-checkout inventory updates.',
      stack: ['Java', 'MySQL', 'JDBC'],
      impact: 'Real-time stock validation & auto-update',
      interactiveDemo: 'canteen-system',
      span: 'featured',
      surface: 'dark',
      story: {
        challenge:
          'Manual campus canteen billing and stock tracking lead to calculation errors, overselling out-of-stock items, and slow counter queues.',
        architecture:
          'Built a structured Java application connected to a MySQL relational schema through JDBC, enforcing pre-checkout validation rules before committing inventory deductions.',
        decisions: [
          'Calculates the customer’s total bill dynamically from all selected items in the cart.',
          'Validates both that the cart is non-empty and that sufficient stock is available before allowing checkout.',
          'Tracks live stock levels in MySQL and automatically updates remaining quantities immediately after each completed checkout.',
        ],
        outcomes: [
          { metric: 'JDBC', detail: 'Direct Java-to-MySQL database connection for persistent canteen records' },
          { metric: 'Pre-Check', detail: 'Blocks checkout on empty carts or insufficient stock quantities' },
          { metric: 'Auto-Sync', detail: 'Updates item stock levels automatically after every transaction' },
        ],
      },
    },
    {
      id: 'proj-gravity-flip',
      title: 'Gravity Flip',
      kicker: 'Interactive Game · Mechanics',
      category: 'interactive',
      categoryLabel: 'Interactive & Web',
      year: 'Personal Project',
      role: 'Creator',
      summary:
        'Fast-paced interactive game built around instant gravity inversion, obstacle timing, and responsive state loops where a single input flips movement direction.',
      stack: ['Game Logic', 'State Loop', 'Interactive UI'],
      impact: 'Playable live preview · Instant input response',
      interactiveDemo: 'gravity-flip',
      span: 'standard',
      surface: 'light',
      story: {
        challenge:
          'Creating an approachable one-button arcade experience where gravity reversal feels immediate, predictable, and rewarding as speed increases.',
        architecture:
          'Structured around a deterministic frame loop tracking vertical velocity, inverted ceiling/floor bounds, obstacle spawns, and collision detection.',
        decisions: [
          'Mapped gravity inversion to a single responsive tap/space action for zero-friction playability.',
          'Tuned obstacle spacing and hitbox tolerance so failures feel fair and encourage instant retries.',
        ],
        outcomes: [
          { metric: '1-Tap', detail: 'Instant gravity polarity flip with crisp state transitions' },
          { metric: 'Real-Time', detail: 'Continuous score tracking and collision checks per frame' },
        ],
      },
    },
    {
      id: 'proj-clouds-decorators',
      title: 'Clouds Decorators',
      kicker: 'Client Website · Codex & StackBlitz',
      category: 'interactive',
      categoryLabel: 'Interactive & Web',
      year: 'Web Project',
      role: 'Web Developer',
      summary:
        'Brand and service showcase website created for Clouds Decorators using Codex and StackBlitz, organized around clear visual storytelling and event inquiry flows.',
      stack: ['Codex', 'StackBlitz', 'Web UI'],
      impact: 'Built & iterated live in StackBlitz',
      interactiveDemo: 'clouds-decorators',
      span: 'standard',
      surface: 'light',
      story: {
        challenge:
          'Presenting Clouds Decorators’ event styling and custom decor offerings online with clean structure, clear service categories, and easy client reachability.',
        architecture:
          'Prototyped and assembled in StackBlitz using Codex-assisted iteration to move smoothly from layout structure to polished responsive sections.',
        decisions: [
          'Focused on calm visual hierarchy so event themes and decoration services remain the centerpiece.',
          'Used rapid in-browser previews in StackBlitz to verify responsive spacing across desktop and mobile viewports.',
        ],
        outcomes: [
          { metric: 'End-to-End', detail: 'Complete brand showcase designed and assembled in StackBlitz' },
          { metric: 'Responsive', detail: 'Clean service layout adapted for both mobile and desktop visitors' },
        ],
      },
    },
  ] satisfies ProjectCaseStudy[],

  skills: [
    {
      id: 'programming',
      title: 'Programming Languages',
      summary: 'Basic-to-intermediate proficiency across procedural, scripting, and OOP languages.',
      items: [
        { name: 'Java', context: 'Application logic, OOP fundamentals, and JDBC integration' },
        { name: 'Python', context: 'Scripting, problem solving, and structured algorithms' },
        { name: 'C', context: 'Core syntax, memory concepts, and foundational programming' },
      ],
    },
    {
      id: 'database',
      title: 'Database & Connectivity',
      summary: 'Relational data storage, querying, and Java database integration.',
      items: [
        { name: 'MySQL', context: 'Relational schemas, inventory tracking, and SQL queries' },
        { name: 'JDBC', context: 'Connecting Java applications to MySQL databases reliably' },
        { name: 'Data Handling', context: 'Cart validation, stock checks, and post-checkout updates' },
      ],
    },
    {
      id: 'web',
      title: 'Web & Rapid Prototyping',
      summary: 'Hands-on experience building websites and interactive browser projects.',
      items: [
        { name: 'Codex', context: 'AI-assisted code generation, iteration, and debugging' },
        { name: 'StackBlitz', context: 'Browser-based workspace setup and live web deployment' },
        { name: 'Interactive UI', context: 'Frontend structure for Clouds Decorators & Gravity Flip' },
      ],
    },
    {
      id: 'interests',
      title: 'Areas of Interest',
      summary: 'Engineering habits and focus areas I aim to deepen during an internship.',
      items: [
        { name: 'Debugging and Testing', context: 'Finding edge cases and verifying expected outputs' },
        { name: 'Database Systems', context: 'Keeping stored records consistent across user actions' },
        { name: 'User Needs in Software', context: 'Building practical interfaces people find intuitive' },
      ],
    },
  ] satisfies SkillDomain[],

  strengths: [
    {
      id: 'str-quick-learner',
      title: 'Quick Learner',
      category: 'Adaptability',
      detail: 'Picks up new languages, frameworks, and tools like Codex and StackBlitz rapidly through hands-on building.',
    },
    {
      id: 'str-teamwork',
      title: 'Teamwork',
      category: 'Collaboration',
      detail: 'Communicates clearly in English and Tamil and collaborates smoothly toward shared project milestones.',
    },
    {
      id: 'str-adaptability',
      title: 'Adaptability',
      category: 'Growth Mindset',
      detail: 'Comfortable switching between backend Java/MySQL database work and frontend web prototyping.',
    },
    {
      id: 'str-perceptive',
      title: 'Perceptive',
      category: 'Problem Solving',
      detail: 'Notices subtle edge cases—such as empty carts, stock thresholds, and user flow friction—early.',
    },
    {
      id: 'str-composed',
      title: 'Composed',
      category: 'Reliability',
      detail: 'Stays calm and methodical while debugging issues, testing logic, and working under deadlines.',
    },
    {
      id: 'str-languages',
      title: 'Bilingual Communication',
      category: 'Languages Known',
      detail: 'Fluent in Tamil and English for seamless communication across local and broader engineering teams.',
    },
  ] satisfies StrengthItem[],
} as const;
