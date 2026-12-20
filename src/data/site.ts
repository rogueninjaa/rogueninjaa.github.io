export interface Project {
  id: string;
  title: string;
  category: string;
  filterKey: 'embedded' | 'forensics' | 'systems' | 'ctf';
  stack: string[];
  repo: string;
  summary: string;
  details: string[];
}

export interface Activity {
  org: string;
  role: string;
  period?: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  period?: string;
  detail?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const SITE = {
  name: 'Mohamed Aziz El Hamdani',
  handle: 'rogueninjaa',
  shortMark: 'rogueninjaa',
  title: 'Mohamed Aziz El Hamdani — Embedded Systems & Digital Forensics',
  headline:
    'Pre-engineering student focused on embedded systems and digital forensics.',
  location: 'Tunis, Tunisia',
  github: 'https://github.com/rogueninjaa',
  email: 'mohamedaziz.elhamdani@etudiant-fst.utm.tn',
  cvPath: '/cv.pdf',
  bio: 'Pre-engineering student in mathematics, physics, and computer science at the Faculty of Sciences of Tunis. I build and test low-level hardware prototypes, administer self-hosted Linux infrastructure, and investigate digital evidence with my CTF team.',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'PRJ-01',
    title: 'ESP32 Motion Alarm',
    category: 'Embedded Systems',
    filterKey: 'embedded',
    stack: ['ESP32', 'Arduino C++', 'PIR Sensor', 'GPIO', 'Breadboard'],
    repo: 'https://github.com/rogueninjaa/esp32-motion-alarm',
    summary:
      'Breadboard motion alarm combining a passive infrared sensor, LED, and buzzer, complete with wiring instructions and a hardware demonstration.',
    details: [
      'Wrote Arduino C++ firmware that reads the sensor once per loop so both outputs respond deterministically to the same signal.',
      'Verified the sketch using simulated GPIO pins and time—testing the 60-second warm-up period, sustained motion, and repeated triggers.',
      'Recorded three full alarm cycles on physical hardware.',
    ],
  },
  {
    id: 'PRJ-02',
    title: 'Ubuntu Home Server & SSH Audit Tool',
    category: 'Systems / Security',
    filterKey: 'systems',
    stack: [
      'Ubuntu Linux',
      'Python',
      'SSH',
      'Pi-hole',
      'Quad9',
      'Samba',
      'Tailscale',
    ],
    repo: 'https://github.com/rogueninjaa/ubuntu-laptop-homelab',
    summary:
      'Repurposed laptop running a headless Ubuntu home server with Pi-hole, Samba, Tailscale, and a custom Python auditing tool for system health and configuration changes.',
    details: [
      'Deployed Pi-hole with Quad9 upstream DNS and Samba file sharing, secured behind Tailscale and SSH.',
      'Built a Python tool that collects system state over SSH and diffs snapshots.',
      'Tested on the live server to separate persistent warnings from new changes since the previous check.',
    ],
  },
  {
    id: 'PRJ-03',
    title: 'Suspicious Email Forensic Investigation',
    category: 'Digital Forensics',
    filterKey: 'forensics',
    stack: [
      'Kali Linux VM',
      'Email Header Analysis',
      'File Signatures',
      'HEIC Metadata',
      'Threat Intelligence',
    ],
    repo: 'https://github.com/rogueninjaa/phishing-email-forensic-investigation',
    summary:
      'Real-world digital forensics case study investigating a suspicious email through header analysis, attachment extraction, HEIC metadata inspection, and threat intelligence.',
    details: [
      'Preserved the original message and inspected authentication headers inside an isolated Kali Linux VM.',
      'Extracted a HEIC attachment and verified its file signature and embedded metadata.',
      'Published a redacted report demonstrating why a recipient name/address mismatch warranted investigation without proving malicious intent.',
    ],
  },
  {
    id: 'PRJ-04',
    title: 'ESP32 Color Memory Game',
    category: 'Embedded Systems',
    filterKey: 'embedded',
    stack: ['ESP32', 'Arduino C++', 'Push Buttons', 'LEDs', 'Breadboard'],
    repo: 'https://github.com/rogueninjaa/esp32-color-memory-game',
    summary:
      'Four-button hardware memory game built on the ESP32. Players repeat random color patterns across seven levels to unlock a hidden LED light show.',
    details: [],
  },
];

export const ACTIVITIES: Activity[] = [
  {
    org: 'KurotBytes',
    role: 'CTF Team — Digital Forensics Specialist',
    summary:
      'Compiled 12 field guides with practice files and a forensic decision tree covering network traffic, memory dumps, and firmware analysis.',
    highlights: [
      'CTF 103 (Securinets FST)',
      'Securinets TEK UP CTF',
      'BeaverZilla',
      'Cyber Horizon 1.0',
    ],
  },
  {
    org: 'Securinets FST',
    role: 'Research & Development',
    period: 'Oct 2025 – Present',
    summary:
      'Member of the cryptography research lab. Completed the Junior Ethical Hackers Bootcamp; currently in the Purple Team Bootcamp.',
    highlights: [
      'OSINT',
      'Active reconnaissance',
      'Web exploitation',
      'Safe dark web access',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Faculty of Sciences of Tunis',
    credential: 'Pre-engineering in Mathematics, Physics, and Computer Science',
    period: 'Sep 2025 – Present',
  },
  {
    institution: 'Lycée El Attarine, Ariana',
    credential: 'Tunisian Baccalaureate in Computer Science',
    detail: 'Ranked 60th nationwide (17.9/20)',
  },
  {
    institution: 'NVIDIA Certificate of Competency',
    credential: 'Building LLM Applications With Prompt Engineering',
    period: 'Dec 2026',
    detail: 'ID: LHphySLVRA2AArQhfo2AMA',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    group: 'Programming',
    items: ['C', 'C++', 'Python', 'Bash', 'SQL', 'JavaScript'],
  },
  {
    group: 'Hardware',
    items: [
      'ESP32',
      'Arduino IDE',
      'GPIO',
      'Digital Sensors',
      'Breadboard Prototyping',
    ],
  },
  {
    group: 'Systems',
    items: ['Linux', 'Git', 'SSH', 'DNS', 'Samba', 'Tailscale', 'MySQL'],
  },
  {
    group: 'Languages',
    items: [
      'Arabic (Native)',
      'English (Fluent)',
      'French (Intermediate)',
    ],
  },
];

export const BLOG_CATEGORIES = [
  'embedded',
  'forensics',
  'systems',
  'ctf',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
