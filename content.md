# Content Brief — Mohamed Aziz El Hamdani

## Identity
- Name: Mohamed Aziz El Hamdani
- Handle: rogueninjaa
- Headline: Pre-engineering student focused on embedded systems and digital forensics.
- Location: Tunis, Tunisia
- GitHub: https://github.com/rogueninjaa
- Email: mohamedaziz.elhamdani@etudiant-fst.utm.tn
- CV Download: /cv.pdf (optional — drop Mohamed-Aziz-El-Hamdani-CV-Classic.pdf into public/ as cv.pdf)

## Short Bio
Pre-engineering student in mathematics, physics, and computer science at the Faculty of Sciences of Tunis. I build and test low-level hardware prototypes, administer self-hosted Linux infrastructure, and investigate digital evidence with my CTF team.

## Selected Projects

### 1. ESP32 Motion Alarm
- Category: Embedded Systems
- Stack: ESP32, Arduino C++, PIR Sensor, GPIO, Breadboard
- Repo: https://github.com/rogueninjaa/esp32-motion-alarm
- Summary: Breadboard motion alarm combining a passive infrared sensor, LED, and buzzer, complete with wiring instructions and a hardware demonstration.
- Key Technical Details:
  - Wrote Arduino C++ firmware that reads the sensor once per loop so both outputs respond deterministically to the same signal.
  - Verified the sketch using simulated GPIO pins and time—testing the 60-second warm-up period, sustained motion, and repeated triggers.
  - Recorded three full alarm cycles on physical hardware.

### 2. Ubuntu Home Server & SSH Audit Tool
- Category: Systems / Security
- Stack: Ubuntu Linux, Python, SSH, Pi-hole, Quad9, Samba, Tailscale
- Repo: https://github.com/rogueninjaa/ubuntu-laptop-homelab
- Summary: Repurposed laptop running a headless Ubuntu home server with Pi-hole, Samba, Tailscale, and a custom Python auditing tool for system health and configuration changes.
- Key Technical Details:
  - Deployed Pi-hole with Quad9 upstream DNS and Samba file sharing, secured behind Tailscale and SSH.
  - Built a Python tool that collects system state over SSH and diffs snapshots.
  - Tested on the live server to separate persistent warnings from new changes since the previous check.

### 3. Suspicious Email Forensic Investigation
- Category: Digital Forensics
- Stack: Kali Linux VM, Email Header Analysis, File Signatures, HEIC Metadata, Threat Intelligence
- Repo: https://github.com/rogueninjaa/phishing-email-forensic-investigation
- Summary: Real-world digital forensics case study investigating a suspicious email through header analysis, attachment extraction, HEIC metadata inspection, and threat intelligence.
- Key Technical Details:
  - Preserved the original message and inspected authentication headers inside an isolated Kali Linux VM.
  - Extracted a HEIC attachment and verified its file signature and embedded metadata.
  - Published a redacted report demonstrating why a recipient name/address mismatch warranted investigation without proving malicious intent.

### 4. ESP32 Color Memory Game
- Category: Embedded Systems
- Stack: ESP32, Arduino C++, Push Buttons, LEDs, Breadboard
- Repo: https://github.com/rogueninjaa/esp32-color-memory-game
- Summary: Four-button hardware memory game built on the ESP32. Players repeat random color patterns across seven levels to unlock a hidden LED light show.

## Cybersecurity & Community
- **KurotBytes (CTF Team):** Digital forensics specialist. Compiled 12 field guides with practice files and a forensic decision tree covering network traffic, memory dumps, and firmware analysis. Competed in CTF 103 (Securinets FST), Securinets TEK UP CTF, BeaverZilla, and Cyber Horizon 1.0.
- **Securinets FST (Research & Development, Oct 2025 – Present):** Member of the cryptography research lab. Completed the Junior Ethical Hackers Bootcamp; currently in the Purple Team Bootcamp. Workshops covered OSINT, active reconnaissance, web exploitation, and safe dark web access.

## Education & Credentials
- **Faculty of Sciences of Tunis** (Sep 2025 – Present): Pre-engineering in Mathematics, Physics, and Computer Science.
- **Lycée El Attarine, Ariana**: Tunisian Baccalaureate in Computer Science — ranked 60th nationwide (17.9/20).
- **NVIDIA Certificate of Competency** (Dec 2026): Building LLM Applications With Prompt Engineering (ID: LHphySLVRA2AArQhfo2AMA).

## Skills Matrix
- **Programming:** C, C++, Python, Bash, SQL, JavaScript
- **Hardware:** ESP32, Arduino IDE, GPIO, Digital Sensors, Breadboard Prototyping
- **Systems:** Linux, Git, SSH, DNS, Samba, Tailscale, MySQL
- **Languages:** Arabic (Native), English (Fluent), French (Intermediate)

## Starter Blog Post Ideas
1. "Phishing Email Forensic Investigation: Separating Anomaly from Malicious Intent"
2. "Diffing Linux Server State Over SSH with Python"
3. "Testing ESP32 Firmware Without Hardware: Simulating GPIO & Timers"
