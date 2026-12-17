export const groups = ['profile', 'experience', 'education', 'projects'];

// Order, permanent anchors, brand names, artwork and URLs are independent of language.
export const slides = [
  {
    id: 'profile',
    group: 'profile',
    title: ['Alejandro', 'Hinojosa'],
    palette: ['#f5f6fc', '#e4e6fa', '#d4edf3', '#6266a4'],
    sections: ['beginnings', 'software', 'distributedSystems'],
    links: [
      ['github', 'https://github.com/AlejandroHinojosaRubio'],
      ['linkedin', 'https://www.linkedin.com/in/alexhinojosarubio/'],
      [
        'aiNotes',
        'https://www.linkedin.com/posts/alexhinojosarubio_amazon-web-services-aws-recently-posted-share-7470830676028661761-dnKN/',
      ],
    ],
  },
  {
    id: 'harbiz',
    group: 'experience',
    title: ['Harbiz'],
    palette: ['#fcf5f6', '#ded4f3', '#ffcec3', '#945776'],
    sections: ['payments', 'coaching', 'migration'],
  },
  {
    id: 'rbi',
    group: 'experience',
    title: ['Restaurant', 'Brands', 'International'],
    palette: ['#fff8f1', '#fbe4d9', '#ffcfbc', '#a6503e'],
    sections: ['loyalty', 'tracing'],
  },
  {
    id: 'eisi',
    group: 'experience',
    title: ['EISI SOFT'],
    palette: ['#f3f9f9', '#deedf2', '#c9e8ef', '#396d83'],
    sections: ['application', 'teamwork'],
  },
  {
    id: 'networks',
    group: 'experience',
    palette: ['#f4f8fc', '#dde8f9', '#d2f0ec', '#416a90'],
    sections: ['telecoms', 'broadcast', 'troubleshooting'],
  },
  {
    id: 'uoc',
    group: 'education',
    title: ['Universitat', 'Oberta de', 'Catalunya'],
    palette: ['#f2f8fc', '#dce9fc', '#c4f1f0', '#44669b'],
    sections: ['distributedSystems', 'thesis'],
  },
  {
    id: 'sjo',
    group: 'education',
    title: ['Sant Josep', 'Obrer'],
    palette: ['#fff8f7', '#f7e3ed', '#f5d6d4', '#95546b'],
    sections: ['microcomputing', 'administration', 'programming'],
  },
  {
    id: 'sitnal',
    group: 'projects',
    title: ['Sitnal'],
    palette: ['#f2faf8', '#dceafc', '#c9f0e2', '#396e8a'],
    roles: ['productOwner', 'projectManager', 'cto', 'designer'],
    sections: ['architecture', 'agents', 'copilot'],
    decisions: ['evidence', 'regression', 'audit', 'runtime'],
    links: [['sembat', '#details-sembat']],
  },
  {
    id: 'trackmania',
    group: 'projects',
    title: ['Trackmania'],
    palette: ['#f2faf6', '#daefe8', '#c0e8ec', '#336f73'],
    sections: ['vessels', 'research'],
    links: [
      [
        'linkedinDemo',
        'https://www.linkedin.com/posts/alexhinojosarubio_im-super-happy-to-share-a-first-overview-share-7308552484094971904-BxG5/',
      ],
    ],
  },
  {
    id: 'sembat',
    group: 'projects',
    title: ['S’Embat', 'Boats'],
    palette: ['#faf9f2', '#e1eef4', '#c7e1ef', '#456d85'],
    sections: ['website', 'operations'],
    metrics: {
      website: ['visitors', 'opened', 'booked'],
      operations: ['records', 'overlaps', 'rentals'],
    },
    links: [
      ['website', 'https://www.sembatboats.com/en/'],
      ['sitnal', '#details-sitnal'],
    ],
  },
  {
    id: 'paddle',
    group: 'projects',
    title: ['Paddle Surf', 'Sant Elm'],
    palette: ['#fff8f1', '#ffebd4', '#cdebe7', '#8d6240'],
    sections: ['localSearch', 'channels'],
  },
];
