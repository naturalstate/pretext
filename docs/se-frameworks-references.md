# Social-Engineering Frameworks & References + Doodle Email Anatomy

> Reference for the Pretext simulation library. Defensive/educational. URLs verified 2026-11-28.
> Where a fact rests only on secondary/vendor sources it is flagged — confirm against the
> primary PDF before quoting a statistic to a client.

---

## Direct answers to the two questions you asked

- **"Is there a MITRE ATT&CK of SE attack types?"** — **Yes, effectively.** MITRE ATT&CK is the de-facto standard. Phishing is **T1566** (Initial Access) with four sub-techniques, plus a parallel reconnaissance set **T1598 "Phishing for Information."** Use these IDs as the backbone for tagging every template.
- **"Is there an OWASP Top Ten of social engineering?"** — **No.** OWASP has **no** official SE/phishing Top 10. The only OWASP SE artifact is a dormant legacy wiki. Third-party "Top 10 phishing techniques" lists are **vendor content, not OWASP** — don't cite them as OWASP. OWASP's relevant real deliverables are the web-app Top 10, the **Top 10 for LLM Applications**, and the Automated Threats project.

---

## PART A — Frameworks, taxonomies & data sources

### 1. MITRE ATT&CK — Phishing (T1566) and Phishing for Information (T1598)
The industry-standard knowledge base of adversary tactics/techniques.

**Initial Access — Phishing (deliver payload/access):**
| ID | Name | URL |
|---|---|---|
| T1566 | Phishing (parent) | https://attack.mitre.org/techniques/T1566/ |
| T1566.001 | Spearphishing Attachment | https://attack.mitre.org/techniques/T1566/001/ |
| T1566.002 | Spearphishing Link | https://attack.mitre.org/techniques/T1566/002/ |
| T1566.003 | Spearphishing via Service | https://attack.mitre.org/techniques/T1566/003/ |
| T1566.004 | Spearphishing Voice (vishing) | https://attack.mitre.org/techniques/T1566/004/ |

**Reconnaissance — Phishing for Information (elicit data, no payload):**
| ID | Name | URL |
|---|---|---|
| T1598 | Phishing for Information (parent) | https://attack.mitre.org/techniques/T1598/ |
| T1598.001 | Spearphishing Service | https://attack.mitre.org/techniques/T1598/001/ |
| T1598.002 | Spearphishing Attachment | https://attack.mitre.org/techniques/T1598/002/ |
| T1598.003 | Spearphishing Link | https://attack.mitre.org/techniques/T1598/003/ |
| T1598.004 | Spearphishing Voice | https://attack.mitre.org/techniques/T1598/004/ |

Primary mitigation across the set is **M1017 User Training**. Don't confuse T1566.004 (gain access via voice) with T1598.004 (gather info via voice). Related techniques worth co-tagging: T1078 Valid Accounts, T1199 Trusted Relationship, T1204 User Execution. For AI lures, also **T1588.007 Acquire Capabilities: Artificial Intelligence** (https://attack.mitre.org/techniques/T1588/007/).

**Library use:** canonical tagging schema. Tag each template with a primary technique ID (credential-harvest email = T1566.002; "confirm your details" survey = T1598.003; vishing = T1566.004). Makes the library machine-mappable to detections/reporting.

### 2. OWASP (what it actually offers — not an SE Top 10)
- **OWASP Top 10 (web):** https://owasp.org/www-project-top-ten/
- **OWASP Top 10 for LLM Applications (2025):** https://genai.owasp.org/llm-top-10/ (see §6)
- **OWASP Automated Threats (OAT):** https://owasp.org/www-project-automated-threats-to-web-applications/
- **Legacy OWASP SE project (dormant — do not cite as a standard):** https://wiki.owasp.org/index.php/OWASP_SE_-_Social_Engineering

### 3. MITRE ENGAGE & D3FEND (defensive side)
- **ENGAGE** — adversary engagement/deception planning: https://engage.mitre.org/
- **D3FEND** — defensive countermeasures mapped to ATT&CK techniques: https://d3fend.mitre.org/

**Library use:** add a "defense tested / countermeasure" field per template from D3FEND.

### 4. Industry data / trend trackers (realism + risk weighting)
| Source | What it is | URL |
|---|---|---|
| Verizon DBIR | Annual breach report; "Social Engineering" is a named pattern | https://www.verizon.com/business/resources/reports/dbir/ |
| Proofpoint State of the Phish / Human Factor | User-behavior & phishing-sim benchmarks | https://www.proofpoint.com/us/resources/threat-reports/state-of-phish |
| APWG | Quarterly Phishing Activity Trends | https://apwg.org/trendsreports/ |
| PhishTank | Verified phishing-URL DB | https://phishtank.org/ |
| OpenPhish | Automated phishing-URL feed | https://openphish.com/ |
| CISA | US gov phishing guidance + free assessments | https://www.cisa.gov/ |
| ENISA Threat Landscape | EU annual threat landscape | https://www.enisa.europa.eu/topics/cyber-threats/threats-and-trends |
| Microsoft Digital Defense Report | Annual Microsoft threat report | https://www.microsoft.com/en-us/security/security-insider/microsoft-digital-defense-report |
| Cofense | Phishing defense/intel + annual reports | https://cofense.com/ |
| KnowBe4 Phishing Benchmark | Phish-prone % by industry/size | https://www.knowbe4.com/phishing-by-industry-benchmarking-report |

DBIR-2025 figures seen via secondary coverage (verify against the PDF before quoting): phishing ≈57% and pretexting ≈30% of SE incidents; MFA-fatigue/"prompt bombing" newly ~14%; ~60% of breaches involve the human element.

### 5. SE kill-chain / taxonomy (academic & practitioner)
- **Mitnick attack cycle** (*The Art of Deception*): research → rapport/trust → exploit → execute.
- **Mouton et al. Social Engineering Attack Framework (SEAF):** ISSA 2014 https://digifors.cs.up.ac.za/issa/2014/Proceedings/Full/107_Paper.pdf ; C&S 2016 https://researchspace.csir.co.za/bitstream/10204/9185/1/Mouton_2016.pdf (secondary sources disagree on phase count — cite the primary).
- **Lockheed Martin Cyber Kill Chain** (phishing = "Delivery"): https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html

**Library use:** a kill-chain phase field (recon → lure → trust → action) as a second axis alongside ATT&CK IDs, for sequencing multi-stage campaigns.

### 6. AI / LLM angle (for AI-themed templates)
- **OWASP Top 10 for LLM Applications (2025):** https://genai.owasp.org/llm-top-10/ — LLM01 Prompt Injection is #1.
- Emerging AI-phishing taxonomies (no settled standard yet): Sophos X-Ops https://www.sophos.com/en-us/blog/a-double-edged-bleeding-edge-classifying-ai-threats ; GenAI-SE framework arXiv https://arxiv.org/pdf/2310.13715 ; Univ. of Turku 2025 thesis https://www.utupub.fi/bitstreams/7cbc7fa2-ab06-4677-98d8-5e12d5f1ae43/download
- ATT&CK anchor: **T1588.007**.
- Vendor stats (unverified): ~1,265% phishing surge post-GenAI; "82.6% of phishing emails contain AI-generated content" (KnowBe4). Treat as vendor-reported.

**Library use:** add an "AI-enabled" axis (AI-written copy / deepfake voice / AI-tool impersonation / prompt-injection of LLM assistants); map AI templates to T1566 + T1588.007 + OWASP LLM Top 10.

---

## PART B — Doodle poll invitation email anatomy

**Checked before building the "finish the Doodle poll" template with a "preview co-workers in the body" feature.**

### What real Doodle invitation emails contain (from Doodle's help center)
- **Sender:** sent through Doodle's own email feature, the sender shows as **"Doodle."** (If the organizer just pastes the link into their own mail client, it's from the organizer's address.) https://help.doodle.com/en/articles/7793792-how-do-i-invite-participants-to-my-group-poll
- **Body:** names the **organizer + poll title** — *"[Organizer] invites you to participate in the Doodle poll [Title]."* Organizer can edit the message, so body text varies.
- **CTA:** a single primary button linking to the poll; clicking opens a view with the inviter, event name, and the voting grid (Yes / No / If-need-be). Exact current button label not published officially.
- **Branding:** Doodle logo/branding; subject follows the "invites you to…" pattern (exact string not documented — confirm with a live test invite).

### Critical finding for the "preview co-workers" feature
**Who-else / names / responses is an ORGANIZER-side view, NOT part of the participant's invitation email.** Doodle's docs state the invitee list (names, or email placeholders until someone votes) is visible **to the organizer inside the poll**. There is **no evidence** that the invitation email lists other invitees' names or who already responded in the body. Participants see others' responses only after clicking into the poll grid. Source: https://help.doodle.com/en/articles/7793809-how-do-i-find-my-poll-invite-list-and-poll-responses

### Verdict
- **Faithful to replicate:** sender "Doodle"; body naming organizer + poll title; single CTA; Doodle branding; editable message.
- **Embellishment (does NOT match real Doodle):** previewing co-workers / "who already responded" in the email body. If we build it for added legitimacy, label it in the library as a **deliberate embellishment**, not a faithful reproduction. (Confirm the exact subject line / CTA label with a live test invite to a controlled inbox.)

---

*Compiled 2026-11-28 for authorized red-team use.*
