// Single source of truth for portfolio content. Mirrors public/parveen-resume.pdf.
export const profile = {
  name: 'Parveen Singh',
  firstName: 'Parveen',
  lastName: 'Singh',
  role: 'Full Stack Developer',
  location: 'Indore, India',
  email: 'parveen.singh.lodhi@gmail.com',
  phone: '+91-9996314237',
  resume: '/parveen-resume.pdf',
  summary:
    'Full Stack Developer specializing in Java, Spring Boot, and React.js, focused on distributed backends, real-time messaging, and reliable APIs.',
  education: {
    institution: 'SGSITS, Indore',
    fullName:
      'Shri Govindram Seksaria Institute of Technology and Science, Indore',
    degree: 'B.Tech in Civil Engineering',
    period: 'Expected 2027',
  },
  metrics: [
    {
      id: 'dsa',
      tag: 'DSA & CP',
      value: '1500+',
      label: 'Problems Solved',
      detail: 'LeetCode & Codeforces',
    },
    {
      id: 'rank',
      tag: 'CONTEST',
      value: '703',
      label: 'Global Rank',
      detail: 'Codeforces Div. 2 Contest',
    },
    {
      id: 'youtube',
      tag: 'YOUTUBE',
      value: '11.6K',
      label: 'Channel Views',
      detail: '63 videos on Logic Layer',
    },
    {
      id: 'degree',
      tag: 'EDUCATION',
      value: '2027',
      label: 'B.Tech SGSITS',
      detail: 'Indore, Expected Graduation',
    },
  ],
  focusAreas: [
    {
      area: 'Distributed Backends',
      summary:
        'Multi-service Spring Boot architectures with control and data plane separation, REST APIs, and Low-Level Design.',
    },
    {
      area: 'Real-Time & Streaming',
      summary:
        'Zero-downtime Kafka event pipelines, Redis pub/sub scaling, WebSocket signaling, and peer-to-peer WebRTC.',
    },
    {
      area: 'Security & Persistence',
      summary:
        'OAuth2 and JWT authentication, Flyway-managed MySQL & PostgreSQL schemas, MongoDB analytics, and Docker.',
    },
  ],
  skillGroups: [
    {
      category: 'Languages',
      items: ['Java', 'C++', 'HTML', 'CSS'],
    },
    {
      category: 'Frameworks',
      items: ['Spring Boot', 'REST APIs', 'React'],
    },
    {
      category: 'Databases',
      items: ['MySQL (SQL)', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Infrastructure',
      items: ['Kafka', 'Redis', 'Docker', 'Git', 'Postman'],
    },
    {
      category: 'Architecture & CS',
      items: ['Microservices', 'LLD', 'REST Design', 'DSA', 'OOP'],
    },
  ],
  socials: {
    github: 'https://github.com/parveen-singh09',
    linkedin: 'https://www.linkedin.com/in/parveen-s-809880218',
  },
};

export const projects = [
  {
    index: '01',
    title: 'Smart API Gateway',
    subtitle: 'Multi-tenant API gateway with zero-downtime route updates',
    url: 'https://github.com/parveen-singh09',
    linkLabel: 'GitHub',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'MySQL', 'MongoDB', 'React', 'Docker'],
    specs: [
      {
        label: 'Architecture',
        detail: 'Three Spring Boot microservices: control plane, data plane, and analytics service.',
      },
      {
        label: 'Live Propagation',
        detail: 'Routes created in the React admin console propagate over Kafka with zero restart.',
      },
      {
        label: 'Security & Speed',
        detail: 'JWT (OAuth2 resource server), RestClient inter-service calls, and Redis route caching.',
      },
      {
        label: 'Data & Infra',
        detail: 'MySQL via Flyway, MongoDB usage events via Kafka, containerized with Docker Compose.',
      },
    ],
  },
  {
    index: '02',
    title: 'DialogBuddy',
    subtitle: 'English speaking platform with peer-to-peer WebRTC voice calls',
    url: 'https://dialogbuddy.com',
    linkLabel: 'dialogbuddy.com',
    stack: ['Java', 'Spring Boot', 'WebRTC', 'WebSocket', 'PostgreSQL', 'Redis', 'JWT', 'Docker'],
    specs: [
      {
        label: 'Matchmaking',
        detail: 'Backend service pairs available speakers and connects them over peer-to-peer WebRTC voice.',
      },
      {
        label: 'Signaling & NAT',
        detail: 'WebSocket-based WebRTC signaling paired with TURN/STUN for reliable audio across NATs.',
      },
      {
        label: 'Scale & Auth',
        detail: 'Redis pub/sub across instances, secured with JWT, Google OAuth2, and WS handshake guard.',
      },
      {
        label: 'Data & Testing',
        detail: 'PostgreSQL + Flyway migrations, multi-stage Docker build, verified with Testcontainers.',
      },
    ],
  },
];
