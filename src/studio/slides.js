export const groups = ['Profile', 'Experience', 'Education', 'Projects'];

export const slides = [
  {
    id: 'profile',
    label: 'Alejandro Hinojosa',
    group: 0,
    period: 'Software Engineer',
    title: ['Alejandro', 'Hinojosa'],
    role: 'Backend & full-stack engineering',
    copy: 'I build software for payments, memberships and bookings. Before I traced requests across services, I traced cables at a TV station.',
    palette: ['#f5f6fc', '#e4e6fa', '#d4edf3', '#6266a4'],
    more: 'About me',
    heading: 'From networks to distributed systems',
    sections: [
      [
        'How I started',
        'I studied hardware and networks at Sant Josep Obrer. I started out installing routers, then moved into IT support at IB3. Helping a reporter edit a video could mean fixing anything from a faulty cable to the editing software.',
      ],
      [
        'Why I chose software',
        'My first PHP class got me hooked. I spent my free time teaching myself JavaScript, React and Express. In 2021 I landed my first full-stack job at EISI SOFT.',
      ],
      [
        'What still fascinates me',
        'I fell in love with distributed systems at RBI. One tap in a loyalty app could send a request through several services to a partner’s API. I wanted to understand every step. Today I work on payments and coaching tools at Harbiz.',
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
    copy: 'I work with React and Express on a coaching platform used by tens of thousands of people in Spain and Latin America.',
    palette: ['#fcf5f6', '#ded4f3', '#ffcec3', '#945776'],
    more: 'View experience',
    heading: 'Building tools for coaches',
    sections: [
      [
        'Subscriptions and payments',
        'After RBI, I joined a smaller platform where I work on both sides of the checkout. I implement Stripe subscription flows and the rules that determine which payment methods each client sees.',
      ],
      [
        'Personalised coaching',
        'I’ve worked with Google ADK on tools that generate training and nutrition plans. I also designed and prototyped an AI agent service that streams results to the interface using the Vercel AI SDK and server-sent events.',
      ],
      [
        'Updating a live platform',
        'I help migrate Meteor and Blaze interfaces to React. Our TypeScript monorepo also includes React Native and Node.js services. I build test harnesses and internal tools to catch regressions across the platform.',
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
    copy: 'My biggest leap was going from a PHP application to a global, event-driven platform on AWS serving millions of customers.',
    palette: ['#fff8f1', '#fbe4d9', '#ffcfbc', '#a6503e'],
    more: 'View experience',
    heading: 'My first distributed system at scale',
    sections: [
      [
        'One membership, several services',
        'I integrated Blue Light Card into Burger King UK’s loyalty programme so members could unlock discounts. Behind the GraphQL gateway, we used Strategy and Factory patterns in NestJS so we could add partners without rewriting the core service.',
      ],
      [
        'Where a request can fail',
        'When a request failed, I used logs and real-time monitoring to trace it across services with other teams and external partners. My time at IB3 had taught me to check what each system actually received from the one before it.',
      ],
      [
        'Taking on more responsibility',
        'I earned a promotion to Software Engineer II in December 2023. The next year our three-person team won RBI’s internal hackathon with a QR wallet prototype that made redeeming loyalty points easier at self-service kiosks.',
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
    copy: 'This was my first job writing software. I fixed bugs and built new features in an existing PHP application.',
    palette: ['#f3f9f9', '#deedf2', '#c9e8ef', '#396d83'],
    more: 'View experience',
    heading: 'My first production code',
    sections: [
      [
        'Learning an existing application',
        'I’d learnt PHP at school and JavaScript on my own. At EISI SOFT I put them together, working with jQuery in the browser, CodeIgniter on the server and MariaDB for storage.',
      ],
      [
        'Working on a shared codebase',
        'I learnt how to make changes to software other people depended on. I worked in a Kanban team, used Docker for local development and helped maintain the technical documentation.',
      ],
    ],
  },
  {
    id: 'networks',
    label: 'Early roles',
    group: 1,
    period: '2018 & 2021',
    title: ['Systems &', 'networks'],
    role: 'Telecoms installer & systems administrator',
    copy: 'I started out installing network equipment. A few years later, I supported the tools reporters at IB3 used to get their stories on air.',
    palette: ['#f4f8fc', '#dde8f9', '#d2f0ec', '#416a90'],
    more: 'View experience',
    heading: 'From IP phones to broadcast IT',
    sections: [
      [
        'Euroworking Systems',
        'In the summer of 2018, I ran data cables, installed IP phones and Wi-Fi repeaters, and configured routers and telephone systems. I returned to Euroworking in 2021 for a systems administration internship.',
      ],
      [
        'Grupo Mediapro at IB3',
        'In August and September 2021, I worked as a systems administrator at IB3, the Balearic Islands’ public broadcaster. I supported the software reporters used to import and edit video footage.',
      ],
      [
        'Tracing a fault',
        'I supported every department at the station. A problem could take me from checking a user’s permissions to testing monitors and peripherals or tracing network cabling. I documented fixes so my colleagues could use them too.',
      ],
    ],
  },
  {
    id: 'uoc',
    label: 'UOC',
    group: 2,
    period: 'Sep 2021 – Sep 2027 (expected)',
    title: ['Universitat', 'Oberta de', 'Catalunya'],
    role: 'BSc in Computer Engineering',
    copy: 'I’m studying Computer Engineering alongside my job. The questions I ran into at RBI now shape what I want to research.',
    palette: ['#f2f8fc', '#dce9fc', '#c4f1f0', '#44669b'],
    more: 'View studies',
    heading: 'How do services recover?',
    sections: [
      [
        'Distributed systems',
        'What happens if one service finishes its work but the next never receives the update? I’m interested in how services coordinate, keep their data consistent and recover after failures.',
      ],
      [
        'A possible thesis direction',
        'I’d like to compare centralised and decentralised coordination in event-processing systems. I’d run the same workloads and introduce the same failures to see how each design affects performance and recovery.',
      ],
      [
        'Alongside my degree',
        'I’ve also taken courses in AWS Cloud Technical Essentials, Clean Code, NestJS Fundamentals and schema-first GraphQL.',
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
    copy: 'Two vocational qualifications took me from computer hardware and subnet masks to managing servers and writing my first lines of PHP.',
    palette: ['#fff8f7', '#f7e3ed', '#f5d6d4', '#95546b'],
    more: 'View studies',
    heading: 'From subnet masks to PHP',
    sections: [
      [
        '2017 – 2019 · Technician',
        'I studied Microcomputer Systems and Networks, from PC hardware to binary addressing and subnet masks. In 2018 our school team placed seventh nationally in INCIBE’s CyberOlympics cybersecurity competition.',
      ],
      [
        '2019 – 2021 · Higher Technician',
        'In Network Systems Administration, I learnt to divide IP networks into subnets, configure shared services and manage servers from the command line. I also learnt to write scripts.',
      ],
      [
        'Discovering programming',
        'I learnt PHP during my second qualification and worked on a Microsoft Azure project with a design school. By the time I finished, I was spending my free time learning JavaScript.',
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
