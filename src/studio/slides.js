export const groups = ['Profile', 'Experience', 'Education', 'Projects'];

export const slides = [
  {
    id: 'profile',
    label: 'Alejandro Hinojosa',
    group: 0,
    period: 'Software Engineer',
    title: ['Alejandro', 'Hinojosa'],
    role: 'Backend & full-stack engineering',
    copy: 'I build software for payments, memberships and bookings. My background in networks shapes how I think about reliability in production.',
    palette: ['#f5f6fc', '#e4e6fa', '#d4edf3', '#6266a4'],
    more: 'About me',
    heading: 'From networks to software',
    sections: [
      [
        'My path',
        'I started out installing network equipment and supporting IT systems. I moved from systems administration at Mediapro to building applications at EISI SOFT, then to international services at RBI and a coaching platform at Harbiz.',
      ],
      [
        'How I work',
        'I like following a request from the interface to the database. What can fail along the way? What will the customer see? What evidence will we have to diagnose it?',
      ],
      [
        'What I’m exploring',
        'I’m studying Computer Engineering and experimenting with event-driven systems in Go and Kafka. I’m particularly interested in coordination and fault tolerance.',
      ],
    ],
    links: [
      ['GitHub', 'https://github.com/AlejandroHinojosaRubio'],
      ['LinkedIn', 'https://www.linkedin.com/in/alexhinojosarubio/'],
      [
        'My notes on AI-assisted development',
        'https://www.linkedin.com/posts/alexhinojosarubio_amazon-web-services-aws-recently-posted-share-7470830676028661761-dnKN/',
      ],
    ],
  },
  {
    id: 'harbiz',
    label: 'Harbiz',
    group: 1,
    period: 'Apr 2025 – Present',
    title: ['Harbiz'],
    role: 'Full-stack Developer',
    copy: 'I work on subscriptions, payments and AI-assisted coaching for a fitness platform used by tens of thousands of people.',
    palette: ['#fcf5f6', '#ded4f3', '#ffcec3', '#945776'],
    more: 'View experience',
    heading: 'Building a coaching platform',
    sections: [
      [
        'Payments',
        'I work on Stripe subscriptions, alternative payment methods and the eligibility rules that determine which payment options each customer can use.',
      ],
      [
        'AI and streaming',
        'I build tools to generate personalised training and nutrition plans. I’ve worked on backend orchestration with Google ADK and the Vercel AI SDK, including streaming results to the interface with server-sent events.',
      ],
      [
        'Keeping a live product maintainable',
        'I help move Meteor and Blaze interfaces to React in a shared TypeScript monorepo. I also build test harnesses and internal tools that make regressions easier to catch.',
      ],
    ],
  },
  {
    id: 'rbi',
    label: 'RBI',
    group: 1,
    period: 'Sep 2022 – Apr 2025',
    title: ['Restaurant', 'Brands', 'International'],
    role: 'Software Engineer I → II',
    copy: 'I built integrations for international platforms serving millions of customers, including the Blue Light Card integration for Burger King UK.',
    palette: ['#fff8f1', '#fbe4d9', '#ffcfbc', '#a6503e'],
    more: 'View experience',
    heading: 'One service, different partners',
    sections: [
      [
        'Linking memberships',
        'Burger King UK customers could link their Blue Light Card membership to their loyalty account and unlock discounts. I delivered the integration across the frontend, GraphQL gateway, backend services and partner APIs.',
      ],
      [
        'A common contract',
        'We separated partner-specific validation and linking rules from the shared NestJS service using Strategy and Factory patterns. That made it possible to add partners without tying the core service to each implementation.',
      ],
      [
        'Promotion and hackathon win',
        'I was promoted to Software Engineer II in December 2023. In 2024 our three-person team won RBI’s internal hackathon with a dynamic QR wallet prototype that simplified loyalty redemption at self-service kiosks.',
      ],
    ],
  },
  {
    id: 'eisi',
    label: 'EISI SOFT',
    group: 1,
    period: 'Nov 2021 – Sep 2022',
    title: ['EISI SOFT'],
    role: 'Junior Full-stack Software Developer',
    copy: 'My first full-stack role took me from infrastructure to shipping and maintaining features for web applications.',
    palette: ['#f3f9f9', '#deedf2', '#c9e8ef', '#396d83'],
    more: 'View experience',
    heading: 'My first full-stack role',
    sections: [
      [
        'Web applications',
        'I developed and maintained features using PHP, CodeIgniter, JavaScript, jQuery and MariaDB.',
      ],
      [
        'Working as a team',
        'I worked with Docker-based development environments, version control and technical documentation in a team using Kanban.',
      ],
    ],
  },
  {
    id: 'uoc',
    label: 'UOC',
    group: 2,
    period: '2021 – Present',
    title: ['Universitat', 'Oberta de', 'Catalunya'],
    role: 'BSc in Computer Engineering',
    copy: 'I’m completing my degree alongside my engineering work, with a growing interest in distributed systems and how they recover from failures.',
    palette: ['#f2f8fc', '#dce9fc', '#c4f1f0', '#44669b'],
    more: 'View studies',
    heading: 'Research interests',
    sections: [
      [
        'Distributed systems',
        'I’m interested in how independent components coordinate work, stay consistent and recover when a component fails.',
      ],
      [
        'A possible thesis direction',
        'I’d like to compare centralised and decentralised coordination in event-processing systems, using repeatable workloads and controlled failures to study reliability and performance.',
      ],
    ],
  },
  {
    id: 'sjo',
    label: 'Sant Josep Obrer',
    group: 2,
    period: '2017 – 2021',
    title: ['Sant Josep', 'Obrer'],
    role: 'Systems & network administration',
    copy: 'Two technical qualifications gave me practical experience with operating systems, hardware and the networks applications depend on.',
    palette: ['#fff8f7', '#f7e3ed', '#f5d6d4', '#95546b'],
    more: 'View studies',
    heading: 'Technical training',
    sections: [
      [
        '2019 – 2021 · Higher Technician',
        'I studied systems and network administration, including server operating systems, databases and network services.',
      ],
      [
        '2017 – 2019 · Technician',
        'My first qualification focused on microcomputer systems and networks, hardware maintenance and technical support.',
      ],
      [
        'Further training',
        'I later completed courses in AWS Cloud Technical Essentials, Clean Code, NestJS Fundamentals and GraphQL.',
      ],
    ],
  },
  {
    id: 'sitnal',
    label: 'Sitnal',
    group: 3,
    period: 'In production',
    title: ['Sitnal'],
    role: 'Booking management software',
    copy: 'I built Sitnal to help businesses manage reservations. Running it in production has also changed how I develop software with AI agents.',
    palette: ['#f2faf8', '#dceafc', '#c9f0e2', '#396e8a'],
    more: 'Explore project',
    heading: 'Building and running Sitnal',
    sections: [
      [
        'The product',
        'Sitnal is a booking manager used by real businesses. The customer needs a clear confirmation and the business needs an accurate view of its reservations.',
      ],
      [
        'An architecture question',
        'Imagine two customers trying to book the last place at once. I’d test the outcome with concurrent requests, then retry the successful one to check for duplicates.',
      ],
      [
        'Development with agents',
        'Building Sitnal also changed how I work with dedicated AI agents. What context belongs in project files? What should each agent handle? Which decisions should I review myself?',
      ],
    ],
  },
  {
    id: 'trackmania',
    label: 'Trackmania',
    group: 3,
    period: 'Personal experiment',
    title: ['Trackmania'],
    role: 'Real-time vessel tracking',
    copy: 'I built a learning project with Go and Kafka to explore how streams of position updates become a live view of moving vessels.',
    palette: ['#f2faf6', '#daefe8', '#c0e8ec', '#336f73'],
    more: 'Explore project',
    heading: 'Learning through event streams',
    sections: [
      [
        'Why a vessel tracker?',
        'A moving vessel creates a continuous sequence of updates. It’s a useful way to explore event-driven architectures and the relationship between producers and consumers.',
      ],
      [
        'Questions to investigate',
        'What happens when an older position arrives after a newer one? How should a consumer catch up after a failure? Those are the questions I want to explore next.',
      ],
    ],
    links: [
      [
        'Project demo on LinkedIn',
        'https://www.linkedin.com/posts/alexhinojosarubio_im-super-happy-to-share-a-first-overview-share-7308552484094971904-BxG5/',
      ],
    ],
  },
  {
    id: 'sembat',
    label: 'S’Embat Boats',
    group: 3,
    period: 'Commercial website',
    title: ['S’Embat', 'Boats'],
    role: 'Web development & SEO',
    copy: 'I built a website for a boat charter business to help visitors discover the fleet and get in touch.',
    palette: ['#faf9f2', '#e1eef4', '#c7e1ef', '#456d85'],
    more: 'Explore project',
    heading: 'From search to enquiry',
    sections: [
      [
        'The website',
        'I built the marketing and contact experience with Astro, TypeScript and Tailwind CSS, deployed on Vercel.',
      ],
      [
        'Measuring discoverability',
        'For a seasonal business, I’d compare search traffic over matching months and look at enquiries alongside overall visits.',
      ],
    ],
    links: [['Visit S’Embat Boats', 'https://www.sembatboats.com/en/']],
  },
  {
    id: 'paddle',
    label: 'Paddle Sant Elm',
    group: 3,
    period: 'Commercial website',
    title: ['Paddle', 'Sant Elm'],
    role: 'Web development & SEO',
    copy: 'A local paddle sports website focused on search visibility and helping visitors plan an activity in Sant Elm.',
    palette: ['#fff8f1', '#ffebd4', '#cdebe7', '#8d6240'],
    more: 'Explore project',
    heading: 'Finding a local activity',
    sections: [
      [
        'Local discovery',
        'For someone searching on a phone, the useful questions are practical. What can I do here, where do I go and how do I contact the business?',
      ],
      [
        'What to measure',
        'I’m interested in the relationship between organic search, visits and seasonality, particularly how local demand changes across the year.',
      ],
    ],
  },
];
