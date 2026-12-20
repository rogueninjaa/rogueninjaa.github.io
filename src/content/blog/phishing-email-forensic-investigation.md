---
title: "Phishing Email Forensic Investigation: Separating Anomaly from Malicious Intent"
description: "Redacted walkthrough of a suspicious email investigation covering header inspection, HEIC attachment extraction, file signature verification, metadata review, and threat intelligence triage."
category: forensics
tags:
  - email-headers
  - kali-linux
  - file-signatures
  - heic-metadata
  - threat-intelligence
repo: https://github.com/rogueninjaa/phishing-email-forensic-investigation
status: CASE STUDY
docId: WR-01
---

An unexpected recipient name/address mismatch is enough to warrant triage, but an anomaly on its own does not prove malicious intent. This write-up summarizes the workflow used in the [redacted investigation repository](https://github.com/rogueninjaa/phishing-email-forensic-investigation): isolating the raw message in a Kali Linux VM, inspecting email authentication headers, extracting and verifying a HEIC attachment, and documenting findings without overstating conclusions.

> **Redaction Note:** Identifying headers, addresses, hostnames, and attachment metadata from the original message are redacted below using bracketed placeholders. Only the methodology, command workflow, and evidentiary reasoning are reproduced.

## Scope & Evidence Preservation

The investigation started with a suspicious email exhibiting a mismatch between the displayed recipient name and the underlying mailbox address. Before inspecting any content or attachment, the original message was preserved intact and transferred into an isolated **Kali Linux VM** so that parsing, attachment extraction, and metadata inspection could proceed without affecting the host system.

Key preservation rules followed throughout triage:

- Keep the original `.eml` message read-only as the primary artifact.
- Perform extraction and inspection inside a disposable working directory inside the VM.
- Record findings strictly in terms of what each artifact supports—distinguishing **observed mismatch**, **corroborated indicator**, and **unproven attribution**.

## Header Inspection

In email forensics, the raw header block carries the routing trail and authentication verdicts (`SPF`, `DKIM`, `DMARC`) alongside the display fields rendered by a mail client. A redacted structural view of the headers inspected during triage looks like this:

```text
Return-Path: <[REDACTED-BOUNCE-ADDRESS]>
Received: from [REDACTED-ORIGIN-HOST] ([REDACTED-IP])
        by [REDACTED-RECEIVING-MX] with ESMTPS id [REDACTED-MSG-ID];
        [REDACTED-TIMESTAMP]
Authentication-Results: [REDACTED-RECEIVING-MX];
        spf=[OBSERVED-RESULT] smtp.mailfrom=[REDACTED-SENDER-DOMAIN];
        dkim=[OBSERVED-RESULT] header.d=[REDACTED-DKIM-DOMAIN];
        dmarc=[OBSERVED-RESULT] action=[OBSERVED-ACTION] header.from=[REDACTED-FROM-DOMAIN]
From: "[REDACTED-FROM-NAME]" <[REDACTED-FROM-ADDRESS]>
To: "[REDACTED-DISPLAY-NAME]" <[REDACTED-RECIPIENT-ADDRESS]>
Subject: [REDACTED-SUBJECT]
MIME-Version: 1.0
Content-Type: multipart/mixed; boundary="[REDACTED-BOUNDARY]"
```

Evaluating this layer requires checking consistency rather than relying on a single field:

1. **Display name vs. address:** A recipient display name that does not match the actual mailbox address is a clear triage trigger, because mismatches can arise from spoofing, misconfigured lists, forwarding, or address-book artifacts.
2. **Routing continuity:** Reading `Received:` headers from bottom to top establishes where the message entered the receiving mail infrastructure.
3. **Authentication alignment:** `SPF`, `DKIM`, and `DMARC` results indicate whether the sending domain authorized the relay and whether the signed content remained intact—not whether the message itself is benign.

## Attachment Extraction & File Signature Verification

The message carried an embedded **HEIC** image attachment. Rather than trusting the declared filename or MIME `Content-Type` header, the extracted file was hashed and checked at the binary level for its container signature inside the isolated Kali Linux VM.

```bash
# 1. Verify working directory contents and preserve a hash of the raw artifact
ls -la ./evidence/
sha256sum ./evidence/original.eml

# 2. Inspect extracted attachment type and leading magic bytes
file ./extracted/attachment.heic
xxd -l 32 ./extracted/attachment.heic

# 3. Inspect embedded metadata without opening the file in a desktop viewer
exiftool ./extracted/attachment.heic
```

For an authentic ISO Base Media File Format container such as HEIC, the opening bytes contain an `ftyp` box followed by a compatible brand identifier (for example `heic`, `heix`, or `mif1`). Confirming that the binary header agrees with the declared extension reduces the chance of an executable or archive masquerading behind an image filename.

## Metadata Review & Threat Intelligence

After verifying the file signature, embedded metadata was inspected for internal consistency alongside external threat intelligence checks against observed indicators from the headers and attachment.

| Layer | Question Asked | Evidentiary Limit |
| :--- | :--- | :--- |
| **Email Headers** | Do `To:`, `From:`, `Received:`, and authentication headers align? | Misalignment justifies scrutiny but does not establish attacker intent. |
| **File Signature** | Does the attachment's magic-byte header match `.heic`? | A valid container signature rules out simple extension spoofing, not all risk. |
| **HEIC Metadata** | Are container fields and timestamps coherent with the message context? | Metadata can be stripped, absent, or rewritten by legitimate platforms. |
| **Threat Intelligence** | Are any observed domains, IPs, or hashes already flagged? | A clean lookup only means *no public hit observed*, never proof of safety. |

## Conclusion: Anomaly vs. Malicious Intent

The central takeaway of the published redacted report is disciplined reporting. A recipient name/address mismatch is an **anomaly that warranted structured forensic investigation**. By preserving the original message, validating headers inside an isolated Kali Linux VM, extracting and signature-checking the HEIC attachment, and consulting threat intelligence, the investigation documented what the evidence showed—and explicitly avoided claiming malicious intent where the evidence did not prove it.

Source notes and the redacted report structure are available in the repository: [rogueninjaa/phishing-email-forensic-investigation](https://github.com/rogueninjaa/phishing-email-forensic-investigation).
