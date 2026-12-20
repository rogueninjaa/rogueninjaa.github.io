export interface Project {
  id: string;
  title: string;
  category: string;
  filterKey: 'embedded' | 'forensics' | 'systems' | 'ctf';
  status?: string;
  featured?: boolean;
  stack: string[];
  repo?: string;
  summary: string;
  details: string[];
}

export interface Activity {
  org: string;
  role: string;
  period?: string;
  summary?: string;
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
  altHandle: 'kn1ght',
  shortMark: 'rogueninjaa',
  title: 'Mohamed Aziz El Hamdani — Embedded Systems & Digital Forensics',
  headline:
    'Pre-engineering student focused on embedded systems and digital forensics.',
  location: 'Tunis, Tunisia',
  github: 'https://github.com/rogueninjaa',
  email: 'mohamedaziz.elhamdani@etudiant-fst.utm.tn',
  personalEmail: 'mohamedazizelhamdani@gmail.com',
  cvPath: '/cv.pdf',
  bio: 'Pre-engineering student in mathematics, physics, and computer science at the Faculty of Sciences of Tunis. I build ESP32 hardware prototypes, run a self-hosted Linux home server, and tackle digital forensics challenges with the KurotBytes CTF team—exploring firmware both by writing it and by analyzing it.',
} as const;

export const PROJECT_GROUPS = [
  {
    index: '01',
    id: 'embedded-systems',
    title: 'Embedded Systems',
    filterKey: 'embedded',
  },
  {
    index: '02',
    id: 'digital-forensics',
    title: 'Digital Forensics',
    filterKey: 'forensics',
  },
  {
    index: '03',
    id: 'systems-security',
    title: 'Systems & Security',
    filterKey: 'systems',
  },
] as const;

export const PROJECTS: Project[] = [
  {
    id: 'EMB-01',
    title: 'ESP32 Motion Alarm',
    category: 'Embedded Systems',
    filterKey: 'embedded',
    status: 'HARDWARE TESTED',
    featured: true,
    stack: [
      'ESP32',
      'Arduino C++',
      'HC-SR501 PIR',
      'GPIO',
      'C++17 Test',
      'Breadboard',
    ],
    repo: 'https://github.com/rogueninjaa/esp32-motion-alarm',
    summary:
      'Breadboard motion alarm pairing an HC-SR501 PIR sensor (GPIO 27) with a yellow LED (GPIO 23, 330 Ω resistor) and active-high buzzer module (GPIO 22), with wiring docs and a hardware demo.',
    details: [
      'Reads digitalRead(pirPin) once per loop() pass so both outputs switch deterministically from the same sample after a 60-second setup() warm-up delay.',
      'Compiled for ESP32 Dev Module (esp32:esp32:esp32) using Arduino-ESP32 3.3.12 with no external Arduino libraries.',
      'Verified firmware logic with a host-side C++17 test (tests/motion_alarm_test.cpp) simulating Arduino I/O and elapsed time across warm-up, motion already high at startup, held signals, and repeated transitions.',
      'Recorded three continuous alarm cycles on physical hardware (detection range and response latency are not measured).',
    ],
  },
  {
    id: 'EMB-02',
    title: 'ESP32 Color Memory Game',
    category: 'Embedded Systems',
    filterKey: 'embedded',
    status: 'GITHUB REPO',
    featured: true,
    stack: ['ESP32', 'Arduino C++', 'Push Buttons', 'LEDs', 'Breadboard'],
    repo: 'https://github.com/rogueninjaa/esp32-color-memory-game',
    summary:
      'Four-button hardware memory game built on the ESP32. Players repeat a growing random sequence of LED flashes across seven levels to unlock a hidden LED light show.',
    details: [
      'Includes a wiring guide and demonstration in the public GitHub repository.',
    ],
  },
  {
    id: 'EMB-03',
    title: 'ESP32 ButtonGallery',
    category: 'Embedded Systems',
    filterKey: 'embedded',
    status: 'SYNTAX CHECKED · NO HW TEST',
    featured: false,
    stack: [
      'ESP32',
      'Arduino C++',
      'ST7735 128×128 TFT',
      'Adafruit GFX',
      'SPI',
      'Python',
      'Pillow',
    ],
    summary:
      'Push-button image and animated GIF gallery viewer for an ESP32 driving a 128×128 ST7735 SPI TFT display, paired with a Python/Pillow converter storing palette-indexed RGB565 frames in PROGMEM.',
    details: [
      'Drives the ST7735 over SPI (SCK D18, SDA D23, DC/A0 D27, RESET D26, CS D25) with a tactile button between GPIO 32 (INPUT_PULLUP) and GND; no SD card or filesystem uploader required.',
      'Implements 30 ms non-blocking debounce (advancing once per HIGH→LOW transition, ignored while held), millis() animation timing, and a 32 KiB RAM framebuffer (uint16_t frameBuffer[128 * 128]) for bulk drawRGBBitmap() transfers.',
      'convert_images.py resizes GIF/PNG/JPG/WebP assets to fit 128×128, quantizes up to 256 colors per frame, and writes RGB565 palettes to gallery_data.h.',
      'Desktop C++ syntax-checked with interface stubs only; not yet compiled for ESP32 or tested on physical hardware.',
    ],
  },
  {
    id: 'DF-01',
    title: 'Suspicious Email Forensic Investigation',
    category: 'Digital Forensics',
    filterKey: 'forensics',
    status: 'CASE STUDY',
    featured: true,
    stack: [
      'VMware Workstation',
      'Kali Linux (Offline)',
      'Python email',
      'ExifTool',
      'xxd',
      'xorriso',
      'VirusTotal',
    ],
    repo: 'https://github.com/rogueninjaa/phishing-email-forensic-investigation',
    summary:
      'Sanitized real-world phishing triage and static HEIC forensics case study (PHISH-2026-001) examining an unexpected email to a university mailbox with a recipient display-name/address mismatch.',
    details: [
      'Preserved the raw .eml (134,965 bytes), transferred it into an offline Kali Linux VMware guest via read-only ISO (xorriso + mount -o ro,noexec,nosuid,nodev), and verified guest-side SHA-256 integrity.',
      'Confirmed SPF, DKIM (h= covering to, from, subject), and DMARC passes over ESMTPSA/TLS 1.3 Gmail delivery, then extracted IMG_0704.HEIC (~92 KiB) using Python’s stdlib BytesParser with exclusive file creation (xb).',
      'Verified ISO BMFF ftypheic/meta signature bytes with file and xxd, reviewed EXIF/XMP metadata and strings, and ran a hash-only VirusTotal lookup (Item not found — unknown, not clean; local ClamAV scan was not performed).',
      'Concluded suspicious unsolicited email with unconfirmed malicious intent and no malicious payload identified by static checks—separating anomaly from proof.',
    ],
  },
  {
    id: 'DF-02',
    title: 'CTF Forensics Cheat Sheet',
    category: 'Digital Forensics',
    filterKey: 'forensics',
    status: 'GITHUB REPO',
    featured: false,
    stack: ['Digital Forensics', 'Linux', 'CTF', 'Documentation'],
    repo: 'https://github.com/rogueninjaa/Forensics-cybersecurity-cheat-sheet',
    summary:
      'Twelve Linux CTF forensics field guides paired with command quick-reference sheets, a forensics decision tree, a network practice capture with solutions, and offline exercise packs covering image/media forensics, Linux triage, disks/filesystems, memory (Volatility), SQLite/browsers, archives, logs/timelines, documents/email/Git, encoding/crypto, firmware, and Android.',
    details: [],
  },
  {
    id: 'SYS-01',
    title: 'Ubuntu Laptop Homelab & SSH Audit Tool',
    category: 'Systems / Security',
    filterKey: 'systems',
    status: 'LIVE & TESTED',
    featured: true,
    stack: [
      'Ubuntu Server',
      'Python 3.10+',
      'POSIX Shell',
      'OpenSSH',
      'Pi-hole',
      'Quad9',
      'Samba',
      'Tailscale',
      'Docker',
    ],
    repo: 'https://github.com/rogueninjaa/ubuntu-laptop-homelab',
    summary:
      'Repurposed HP Laptop 15-da0xxx (Celeron N4000, 4 GB DDR4, recovered 232.9 GiB HDD, Ubuntu Server 26.04.1 LTS) running Pi-hole, Samba, Tailscale, and an agentless Python/SSH infrastructure auditing CLI.',
    details: [
      'Deployed Pi-hole with Quad9 upstream DNS and a Samba file share (games) secured behind LAN/Tailscale OpenSSH; Docker is installed with no application workloads yet.',
      'Built an agentless CLI using POSIX shell (collect.sh) and Python 3.10+ stdlib (audit.py, probe.py, rules.py, inventory.py) that runs probe.py remotely via hardened SSH (python3 -I -B -, ClearAllForwardings=yes, ForwardAgent=no, StrictHostKeyChecking=yes, 120 s timeout).',
      'Evaluates system health separately from snapshot drift: the first live audit (12 Dec 2026) ran 27 probes (22 returned data, 5 unavailable, 0 errors), flagging a pending reboot on both runs with no drift; 25 offline unit tests pass.',
      'Documented current limits: a 100 Mbit/s switch caps wired transfers at 12.5 MB/s (HDD averages ~89 MB/s sequential reads); SMART check, backup restore drill, and host firewall policy review remain pending.',
    ],
  },
];

export const ACTIVITIES: Activity[] = [
  {
    org: 'KurotBytes',
    role: 'CTF Team — Digital Forensics Specialist',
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
      'Member of the cryptography research lab. Completed the Junior Ethical Hackers Bootcamp; currently taking part in the Purple Team Bootcamp.',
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
      'ST7735 SPI TFT',
      'Breadboard Prototyping',
    ],
  },
  {
    group: 'Systems',
    items: ['Linux', 'Git', 'SSH', 'DNS', 'Pi-hole', 'Samba', 'Tailscale', 'MySQL'],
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
