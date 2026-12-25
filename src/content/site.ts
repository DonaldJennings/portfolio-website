// Site copy. Blog posts and projects live in the MDX files next to this one.

export const site = {
  name: 'Donald Jennings',
  jobTitle: 'Software and HPC engineer',
  intro:
    'I write mission-critical C++ at Leonardo, and research real-time GPU computing at EPCC, the University of Edinburgh’s supercomputing centre.',
  location: 'Edinburgh, UK',
  credentials: 'IEng MIET',
  github: 'https://github.com/DonaldJennings',
  url: 'https://donaldjennings.dev',
};

export type CareerItem = {
  id: string;
  lane: 'work' | 'study' | 'team';
  short: string;
  title: string;
  org: string;
  dates: string;
  start: number;
  end: number | null;
  summary: string;
  detail?: string;
};

// `start` and `end` are fractional years (2023.5 is mid 2023) that place the bars on the timeline.
// The months they imply are estimates: correct them here. `end: null` means ongoing.
export const career: CareerItem[] = [
  {
    id: 'intern',
    lane: 'work',
    short: 'Intern',
    title: 'Software engineering intern',
    org: 'Leonardo',
    dates: 'Summer 2023',
    start: 2023.42,
    end: 2023.7,
    summary:
      'Led development of an internal tool for mechanical engineers, cleared its feature backlog and set up its release process.',
    detail:
      'Led development of an internal tool for mechanical engineers, cleared its feature backlog and set up its release process.',
  },
  {
    id: 'altra',
    lane: 'work',
    short: 'Altra ERC',
    title: 'Junior Software Engineer',
    org: 'Altra ERC',
    dates: '2021 to 2022',
    start: 2021.5,
    end: 2022.7,
    summary:
      'Led platform features for an education startup across React, Java and AWS serverless.',
    detail:
      'Led development of platform features for an education technology startup, across a React front end, a Java back end and AWS serverless workloads.',
  },
  {
    id: 'ug',
    lane: 'work',
    short: 'Undergraduate',
    title: 'Undergraduate Software Engineer',
    org: 'Leonardo',
    dates: '2023 to 2024',
    start: 2023.7,
    end: 2024.5,
    summary:
      'The first undergraduate the company hired as a software engineer. I worked on safety-critical software through my final year.',
    detail:
      'The first undergraduate the company hired as a software engineer. I worked on safety-critical software through the final year of my degree.',
  },
  {
    id: 'grad',
    lane: 'work',
    short: 'Graduate',
    title: 'Graduate Software Engineer',
    org: 'Leonardo',
    dates: '2024 to 2025',
    start: 2024.5,
    end: 2025.5,
    summary:
      'Wrote modern C++ for defence systems to DO-178C, as scrum master and product designer for the team.',
    detail:
      'Wrote modern C++ for defence systems to DO-178C. Served as scrum master, and as product designer linking the team’s work to the wider solution architecture.',
  },
  {
    id: 'swe',
    lane: 'work',
    short: 'Engineer',
    title: 'Software Engineer',
    org: 'Leonardo',
    dates: '2025 to 2026',
    start: 2025.5,
    end: 2026.5,
    summary:
      'Took the lead on design and implementation, from requirements to release. Won a Leonardo Innovation Award in 2025.',
    detail:
      'Took the lead on design and implementation, across the full lifecycle from requirements to release. Won a Leonardo Innovation Award in 2025.',
  },
  {
    id: 'senior',
    lane: 'work',
    short: 'Senior',
    title: 'Senior Software Engineer',
    org: 'Leonardo',
    dates: '2026 to now',
    start: 2026.5,
    end: null,
    summary:
      'Accountable for software architecture and design quality. I mentor graduate apprentices and demonstrate working systems to customers.',
    detail:
      'I lead the design and implementation of mission-critical software for radar processing. I’m accountable for architecture and design quality, and work with the system architect to improve both. I mentor graduate apprentices and give customer demonstrations of working systems.',
  },
  {
    id: 'bsc',
    lane: 'study',
    short: 'BSc Computer Science',
    title: 'BSc (Hons) Computer Science, First Class',
    org: 'University of Edinburgh',
    dates: '2020 to 2024',
    start: 2020.7,
    end: 2024.45,
    summary:
      'My dissertation on load balancing for serverless computing fed into a paper at ACM Middleware 2024.',
  },
  {
    id: 'engd',
    lane: 'study',
    short: 'EngD',
    title: 'Engineering Doctorate, part-time',
    org: 'University of Edinburgh',
    dates: '2026 to now',
    start: 2026.68,
    end: null,
    summary:
      'Real-time computing on GPUs, with EPCC and Leonardo. The test case is radar signal processing.',
  },
  {
    id: 'hyped',
    lane: 'team',
    short: 'HYPED',
    title: 'Software quality assurance lead',
    org: 'HYPED',
    dates: '2020 to 2021',
    start: 2020.7,
    end: 2021.6,
    summary:
      'Brought automated testing and CI to the C++ codebase of the University of Edinburgh hyperloop team.',
    detail:
      'I brought automated testing with GoogleTest and a CI pipeline to the whole C++ codebase of the University of Edinburgh’s hyperloop team, and wrote its test strategy for international competition.',
  },
];

export const work = {
  intro:
    'I’ve been at Leonardo since 2023. Before that I built an education platform at a startup, and ran software testing for a student hyperloop team.',
  homeIntro:
    'I lead the design and implementation of mission-critical software at Leonardo, and I’m accountable for its architecture. Most of it is C++ on Linux, in places where late or wrong isn’t an option.',
};

export const research = {
  title: 'Real-time computing on GPUs',
  lead: 'Can a GPU meet a hard deadline? That’s the question behind my Engineering Doctorate, which I do part-time alongside my job at Leonardo, the project’s industrial partner.',
  home: [
    'GPUs win on throughput. Real-time systems care about the slowest run, not the average one. My doctorate looks at closing that gap: how fast GPU pipelines can go, how easily they move between machines, and how far you can rely on them.',
    'Before that I worked on cutting latency in distributed serverless systems, published at ACM Middleware 2024.',
  ],
  why: [
    'Most high-performance computing is judged on throughput: how much work gets done in an hour. A real-time system is judged on its worst case. One late answer is a wrong answer.',
    'GPUs were built for the first kind of problem. I’m looking at what it takes to use them for the second. My test case is airborne radar, where the data is growing faster than CPUs are.',
  ],
  facts: [
    { label: 'Degree', value: 'EngD in Sensing, Processing and AI for Defence and Security' },
    { label: 'Started', value: '2026, part-time' },
    {
      label: 'Based at',
      value: 'EPCC and the SPADS Centre for Doctoral Training, University of Edinburgh',
    },
    { label: 'Supervisor', value: 'Prof Mark Bull' },
    { label: 'Partner', value: 'Leonardo' },
  ],
  strands: [
    {
      title: 'Is it fast enough?',
      text: 'Build demanding signal-processing algorithms on GPUs, then measure throughput, latency and energy against multi-core CPUs.',
    },
    {
      title: 'Can it be reconfigured?',
      text: 'Design pipelines that share parts and run across different hardware, without a rewrite for each system.',
    },
    {
      title: 'Can it be trusted?',
      text: 'Work out how software like this could be verified against DO-178C, the standard for airborne software.',
    },
  ],
  testBench: {
    title: 'cuRadar, my test bench',
    text: 'A four-stage signal-processing pipeline in CUDA, using simulated radar data. I’m building it a stage at a time to learn where the time goes.',
    stages: [
      { name: 'Raw signal', text: 'Generates the input data in bulk' },
      { name: 'Range-Doppler', text: 'Batched FFTs along two dimensions' },
      { name: 'CA-CFAR detection', text: 'A sliding-window threshold across the grid' },
      { name: 'Bartlett beamforming', text: 'Matrix work to estimate direction' },
    ],
  },
};

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  url?: string;
  linkLabel?: string;
  summary: string;
};

export const publications: Publication[] = [
  {
    title: 'Near-Storage Processing in FaaS Environments with Funclets',
    authors: ['Alan Nair', 'Raven Szewczyk', 'Donald Jennings', 'Antonio Barbalace'],
    venue: '25th International Middleware Conference, 2024, pages 145 to 157',
    url: 'https://doi.org/10.1145/3652892.3700755',
    linkLabel: 'Read at the ACM Digital Library',
    summary:
      'Serverless functions often spend their time waiting for data. This work moves small pieces of a function to where the data is stored. My part was the load balancing.',
  },
  {
    title:
      'Breaking the Monolith: Dynamic Multi-Tiered Load Balancing for Scalable Serverless Computing',
    authors: ['Donald Jennings'],
    venue: 'Undergraduate dissertation, University of Edinburgh, 2024',
    url: 'https://drive.google.com/file/d/11ZHiQSHvoXia47pfWY72DMCQYCDeXCyN/view?usp=drive_link',
    linkLabel: 'Read the dissertation',
    summary:
      'A policy-driven load balancer for the same runtime. For I/O-heavy work it cut median latency by a factor of 3.13, and made latency ten times less variable under high concurrency.',
  },
];

export const qualifications: { label: string; values: string[] }[] = [
  { label: 'Doctorate', values: ['EngD, University of Edinburgh, 2026 to now'] },
  {
    label: 'Degree',
    values: ['BSc (Hons) Computer Science, First Class, University of Edinburgh, 2024'],
  },
  { label: 'Registration', values: ['Incorporated Engineer (IEng), Member of the IET'] },
  { label: 'Certificate', values: ['SAFe 6.0 Scrum Master'] },
  {
    label: 'Awards',
    values: ['Leonardo Innovation Award, 2025', 'Edinburgh Award, 2022 and 2023'],
  },
];

export const tools: { label: string; value: string }[] = [
  { label: 'Daily', value: 'C++, C, Linux, Qt, Git' },
  { label: 'Research', value: 'CUDA, Python' },
  { label: 'Before now', value: 'Java, React, Node.js, Docker, AWS, Haskell' },
];

export const contact = {
  intro:
    'I’m happy to talk about HPC, GPUs, safety-critical C++, or doing a doctorate alongside a job.',
};
