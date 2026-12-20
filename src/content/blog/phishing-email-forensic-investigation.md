---
title: "Suspicious Email Investigation: Phishing Triage & HEIC Forensics"
description: "Sanitized case study (PHISH-2026-001) documenting offline Kali Linux triage, header authentication review, MIME extraction, HEIC binary inspection, and hash-only threat intelligence."
category: forensics
tags:
  - email-headers
  - kali-linux
  - heic-forensics
  - file-signatures
  - exiftool
  - virustotal
repo: https://github.com/rogueninjaa/phishing-email-forensic-investigation
status: CASE STUDY
docId: PHISH-2026-001
pubDate: 2026-11-30
---

On 29 November 2026, I received an unexpected email on my university-managed mailbox from an unfamiliar external Gmail account. Its subject (`"Very cute picture."`) and body (`"Where were you?"`) implied personal familiarity, accompanied by an inline HEIC attachment (`IMG_0704.HEIC`). As part of purple-team cybersecurity training, I investigated it statically on 30 November 2026 rather than replying or intentionally opening the attachment.

> **Sanitization & Disposition:** This write-up follows the sanitized public report in [phishing-email-forensic-investigation](https://github.com/rogueninjaa/phishing-email-forensic-investigation). Original emails, photographs, raw headers, client IPs, personal addresses, exact photo timestamps, and evidence hashes are omitted. **Final disposition:** *suspicious unsolicited email; malicious intent unconfirmed; no malicious payload identified by the static checks performed.*

## 1. Initial Indicators & Analysis Environment

| Property | Observation |
| --- | --- |
| Date received / investigated | 29 November 2026 / 30 November 2026 |
| Subject / Plain-text body | `Very cute picture.` / `Where were you?` |
| Sender / Recipient | Unknown external Gmail account → university-managed account |
| Attachment | `IMG_0704.HEIC` (inline, Base64, ~92 KiB extracted) |
| Explicit credential or payment request | None observed |

Analysis was scoped strictly to static triage inside a network-isolated **Kali Linux** guest running on **VMware Workstation** (Ubuntu host). Shared folders, clipboard sharing, and drag-and-drop were disabled; evidence entered via a read-only virtual CD/DVD ISO. Internet-based reputation checks were run from the Ubuntu host using the attachment hash only.

## 2. Evidence Acquisition & Integrity

Using Gmail's **Show original → Download Original** workflow preserved the raw SMTP headers, MIME boundaries, and encoded attachment. On Ubuntu, the `.eml` file was packaged into an ISO with `xorriso` and mounted read-only inside Kali:

```bash
xorriso -as mkisofs -R -J \
  -o ~/phishing-transfer.iso ~/phishing-transfer/

sudo mkdir -p /mnt/evidence
sudo mount -o ro,noexec,nosuid,nodev /dev/sr0 /mnt/evidence
mkdir -p ~/investigations/phishing-001
cp "/mnt/evidence/Very cute picture..eml" \
  ~/investigations/phishing-001/original.eml
sudo umount /mnt/evidence
```

Inside the investigation directory, the raw message (`original.eml`, 134,965 bytes / 132 KiB, SMTP mail ASCII text with CRLF line terminators) was hashed with `sha256sum original.eml > hashes.txt` and reverified at the end with `sha256sum -c hashes.txt` (`original.eml: OK`). Hashing confirms guest-side integrity relative to the initial copy; a separate comparison against the host download was recommended but not documented as completed.

## 3. Header & Authentication Analysis

Headers were split at the first blank line (`sed '/^\r\?$/q' original.eml > headers.txt`) and inspected for routing, recipient fields, and authentication results.

- **Recipient anomaly:** The `To:` header paired my exact institutional email address with an unrelated display name, and `Delivered-To` matched my institutional address. Because the mailbox naming convention makes a casual typo less convincing, the mismatch warranted scrutiny—though an incorrect saved contact or imported address book remains plausible.
- **Sender & return path:** `From` and `Return-Path` (observed twice, identically) matched the same external Gmail address; `Message-ID` ended in `@gmail.com`; no explicit `Reply-To` alternative appeared.

| Mechanism | Recorded Result | Interpretation |
| --- | --- | --- |
| `SPF` | `PASS` | Authorized sending source for the envelope domain. |
| `DKIM` | `PASS` | Valid signature associated with `gmail.com` (`h=` included `to`, `from`, `subject`). |
| `DMARC` | `PASS` | Satisfied alignment requirements for the visible sender domain. |
| `ARC` | `ARC-Seal` observed | Not independently validated offline. |

Passing SPF, DKIM, and DMARC reduces the likelihood of basic unauthorized domain spoofing, but does **not** establish the trustworthiness or intent of the account operator. A legitimate Gmail account can still be controlled by an attacker or compromised.

Reading `Received:` headers from older to newer entries reconstructed this delivery path (`ESMTPSA`, TLS 1.3; client IPs, timestamps, and message IDs omitted):

```text
Apple-compatible SMTP client (smtpclient.apple)
    -> smtp.gmail.com (authenticated SMTP / TLS)
    -> Google outgoing mail infrastructure
    -> mx.google.com
    -> university mailbox
```

## 4. MIME Structure & Safe Attachment Extraction

Inspecting `Content-Type`, `Content-Disposition`, and `Content-Transfer-Encoding` headers showed:

```text
multipart/mixed
├── text/plain (7bit)
├── image/heic (inline, base64)
└── text/plain (7bit)
```

To avoid trusting arbitrary MIME-supplied paths or overwriting existing files, the attachment was extracted programmatically using Python's standard library email parser with a fixed filename and exclusive creation mode (`xb`):

```python
from email import policy
from email.parser import BytesParser

with open("original.eml", "rb") as f:
    msg = BytesParser(policy=policy.default).parse(f)

for part in msg.iter_attachments():
    print(repr(part.get_filename()))
    if part.get_filename() == "IMG_0704.HEIC":
        with open("IMG_0704.HEIC", "xb") as f:
            f.write(part.get_payload(decode=True))
```

Walking all `text/plain` parts produced only `'Where were you?\n\n'` and a newline-only part (`'\n'`). No HTML MIME component, URL, credential request, or instruction to execute software appeared in the decoded text.

## 5. Static Analysis of `IMG_0704.HEIC`

### File Signature & Header Bytes

Checking `file IMG_0704.HEIC` and `xxd -l 64 IMG_0704.HEIC` confirmed an ISO Base Media File Format container consistent with HEIC:

```text
00000000: 0000 0028 6674 7970 6865 6963 0000 0000
00000010: 6d69 6631 4d69 4845 4d69 5072 6d69 6166
00000020: 4d69 4842 6865 6963 0000 03de 6d65 7461
```

| Offset | Hex | Interpretation |
| --- | --- | --- |
| `0x00` | `00000028` | First box size: 40 bytes |
| `0x04` | `66747970` | `ftyp` file type box |
| `0x08` | `68656963` | `heic` major brand |
| `0x0C` | `00000000` | Minor version |
| `0x10`+ | Multiple identifiers | Compatible brands |
| `0x28` | `000003de` | Metadata box size |
| `0x2C` | `6d657461` | `meta` box type |

No obvious executable was masquerading as an image. This bounded check does not validate every container box or HEVC bitstream, nor does it rule out parser/decoder exploits.

### EXIF/XMP Metadata & Embedded Strings

ExifTool reported metadata consistent with an ordinary Apple photograph (precise capture time, offsets, photo identifiers, and face-region coordinates omitted):

- **Device & lens:** Apple iPhone 13 Pro back camera (~5.7 mm, f/1.5), capture month September 2026 (metadata-reported), shutter 1/743 s, ~2.1× digital zoom.
- **Dimensions & structure:** EXIF dimensions 4032 × 3024 vs. reported image dimensions 640 × 480, alongside 512 × 512 tile-related dimensions, a 320 × 240 spatial extent, an Apple HDR gain map auxiliary image, and two face-region entries.
- **Warnings/errors:** Empty output for `exiftool -a -warning -error IMG_0704.HEIC`.

Targeted string inspection (`strings -a IMG_0704.HEIC`) matched standard XML/XMP namespace identifiers (`ns.adobe.com/xap/1.0/`, `ns.apple.com/faceinfo/1.0/`, `ns.apple.com/HDRGainMap/1.0/`, `w3.org/1999/02/22-rdf-syntax-ns#`) plus `ftypheic`, `iPhone 13 Pro`, `bplist00`, `application/rdf+xml`, and `XMP Core 6.0.0`. No JavaScript, PowerShell, `cmd.exe`, or `/bin/sh` indicators appeared.

## 6. Threat Intelligence & Antivirus

- **VirusTotal (hash-only lookup from Ubuntu):** Returned **Item not found**—an *unknown* reputation result, not zero detections. Neither the raw email nor the private photograph was uploaded.
- **Local antivirus (ClamAV):** **Not performed.** The `clamav` / `clamav-freshclam` packages were unavailable in the offline guest (an initial attempt mistakenly referenced `clamscan`), and the VM containing evidence was not reconnected to install them.

## 7. Competing Hypotheses, Limitations & Lessons Learned

1. **Hypothesis A — Misdirected legitimate communication:** Compatible with the informal text, Apple Mail indicators, and ordinary image metadata despite the recipient name/address mismatch.
2. **Hypothesis B — Conversation-based social engineering:** An innocuous opener and real photo could invite a reply before a later malicious ask; no follow-up occurred.
3. **Hypothesis C — Malicious image or compromised account:** Valid headers and authentication do not eliminate parser exploitation or account takeover; neither was confirmed or dynamically tested.

**Limitations:** Findings rely on receiving-server authentication headers rather than independent cryptographic revalidation; the image was not intentionally rendered or analyzed dynamically; VirusTotal returned no record; local AV was unavailable; and host-to-guest hash comparison, snapshot restoration, and formal security-team reporting were not documented as completed.

**Key takeaway:** Absence of detected malicious indicators is not proof of safety, and suspicious context is not proof of malicious intent. A well-documented inconclusive result is often the most defensible outcome of real-world phishing triage.
