// Single source of truth for portfolio content. Mirrors the resume.
export const profile = {
  name: 'Parveen Singh',
  role: 'Full Stack Developer',
  tagline: 'Java · Spring Boot · React',
  email: 'parveen.singh.lodhi@gmail.com',
  phone: '+91-9996314237',
  location: 'Indore, India',
  resume: '/parveen-resume.pdf',
  // Public Web3Forms access key (client-side by design).
  web3formsKey: '844135e8-eefd-4422-8e98-49414a3ded05',
  summary:
    'Full Stack Developer specializing in Java, Spring Boot and React.js. I build distributed, scalable systems — including a multi-tenant API gateway with a control plane for route management and a data plane for live request routing. Competitive programming background with 1500+ problems solved, focused on reliable systems and efficient APIs.',
  socials: {
    github: 'https://github.com/parveen-singh09',
    linkedin: 'https://www.linkedin.com/in/parveen-s-809880218',
    // TODO: add profile URLs — resume lists these but the PDF hides the links.
    leetcode: '',
    codeforces: '',
    codechef: '',
  },
  education: {
    school:
      'Shri Govindram Seksaria Institute of Technology and Science (SGSITS), Indore',
    degree: 'B.Tech in Civil Engineering',
    period: 'Expected 2027',
  },
  // Grouped exactly as the resume's Technical Skills section.
  skills: {
    Languages: ['Java', 'C++', 'HTML', 'CSS'],
    'Frameworks & Libraries': ['Spring Boot', 'REST APIs', 'React'],
    Databases: ['MySQL (SQL)', 'NoSQL'],
    'Tools & Platforms': ['Git', 'GitHub', 'Docker', 'Kafka', 'Redis', 'Postman'],
    'Architecture & Design': [
      'Microservices',
      'Low-Level Design (LLD)',
      'REST API Design',
    ],
    'CS Fundamentals': ['Data Structures & Algorithms', 'OOP'],
  },
  achievements: [
    {
      stat: '1500+',
      label: 'Problems solved across LeetCode, Codeforces, CodeChef & GeeksforGeeks',
    },
    {
      stat: '11,640',
      label: 'Views across 63 videos on the Logic Layer YouTube channel',
    },
  ],
};

export const projects = [
  {
    title: 'Smart API Gateway',
    tagline: 'Multi-tenant API gateway with live, zero-downtime route updates',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'MySQL', 'MongoDB', 'React', 'Docker'],
    url: 'https://github.com/parveen-singh09',
    linkLabel: 'GitHub',
    points: [
      'Built as three Spring Boot microservices: a control plane (route + tenant management), a data plane (request routing), and an event-driven analytics service.',
      'Live config propagation over Kafka — routes created in the React admin console apply instantly, with no restart or downtime.',
      'Secured service-to-service and client traffic with JWT (OAuth2 resource server); Redis for low-latency route caching.',
      'MySQL schema via Flyway, usage events streamed to MongoDB over Kafka, Kafka and Redis containerized with Docker Compose.',
    ],
  },
  {
    title: 'DialogBuddy',
    tagline: 'English-speaking platform with peer-to-peer WebRTC voice calls',
    stack: ['Java', 'Spring Boot', 'WebSocket', 'WebRTC', 'PostgreSQL', 'Redis', 'JWT', 'Docker'],
    url: 'https://dialogbuddy.com',
    linkLabel: 'dialogbuddy.com',
    points: [
      'Backend matches available users and connects them over peer-to-peer WebRTC voice calls.',
      'WebSocket-based WebRTC signaling with a TURN/STUN service for reliable audio across NATs, plus a matchmaking service.',
      'Scaled presence and signaling across instances with Redis pub/sub; secured traffic with JWT + Google OAuth2 and a JWT WebSocket handshake interceptor.',
      'Modeled users, calls, chat and friendships in PostgreSQL (Flyway); multi-stage Docker build, tested with Testcontainers.',
    ],
  },
];
