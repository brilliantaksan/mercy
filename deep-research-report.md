# Demand Validation for a Secure AI Evidence Workspace for Government Fraud Investigations

## Executive summary

A secure AI evidence workspace for “government fraud hunters” is strongly directionally validated by three converging signals: (a) **explicit demand framing from entity["organization","Y Combinator","startup accelerator"]** for “complaint-ready” evidence packaging from messy documents, (b) **persistent public pain** around *manual redaction + document handling + inability to trust cloud AI with sensitive material*, and (c) **active procurement and spending** on adjacent workflows (FOIA redaction, digital evidence management, document-heavy modernization). citeturn13view0turn12view0turn12view1turn12view3turn16view0turn17view1turn17view2turn2search9turn14view2turn14view0

The product thesis is emotionally legible when framed as: **“Turn a tip + a folder of chaotic PDFs into a court-ready case file—without leaking the data to the cloud.”** This aligns closely with YC’s stated desire for “not dashboards” but systems that ingest insider tips, parse PDFs, trace entities, and package findings into a filing-ready output. citeturn13view0

Demand for secure handling is not philosophical—government and regulated users are being instructed to **avoid putting sensitive/personal data into general-purpose generative AI** and are explicitly concerned with how vendors handle personal information when prompts are entered into cloud-based tools. citeturn14view2turn14view0

From a build feasibility standpoint, a hackathon demo can credibly ship an end-to-end slice: **PDF ingest → entity extraction → PII auto-redaction → evidence graph + timeline → exportable “complaint-ready” packet**, while **simulating or partially implementing confidential-computing assurances** via an attestation-style UI and isolated workspaces (with clear labeling of what is real vs mocked). The technical basis for “confidential computing” (protecting data *in use* within hardware-backed enclaves/TEEs) is well-grounded in entity["organization","National Institute of Standards and Technology","us standards agency"] guidance. citeturn14view1

## Evidence of demand in public conversations

### YC’s demand statement is unusually direct

YC’s Spring 2026 RFS for **“Infra for Government Fraud Hunters”** provides a near verbatim product spec: accelerate the whistleblower/qui tam workflow by turning an insider tip into organized evidence, including parsing messy PDFs and creating “complaint-ready files.” citeturn13view0

A short, high-signal excerpt (≤25 words):

> “Not dashboards, but intelligent systems that can take an insider tip… parsing messy PDFs… packaging the findings into complaint-ready files.” citeturn13view0  
Source: `https://www.ycombinator.com/rfs`

### Manual redaction is a real, recurring bottleneck

On FOIA workflows, practitioners describe **manual and defensibility-driven workarounds** that are both slow and brittle:

> “Print, redact physically, rescan.” citeturn12view0  
Source: `https://www.reddit.com/r/foia/comments/1q4m4xm/how_to_perform_foia_redaction_for_sensitive/`

The same thread highlights “sanitize” vs “flatten” pitfalls and references specialized tooling used by high-volume agencies (e.g., FOIA Xpress / Secure Release), signaling that redaction is treated as an operational discipline, not a one-click feature. citeturn12view0

In legal-operations contexts, the “pre-cleaning” step is explicitly described as **slow, error-prone, and non-scalable**, which maps directly to your proposed “auto-redact + secure workspace” wedge. citeturn12view1

### The “bad redaction” failure mode is well-known and scary

OSINT and legal-research communities repeatedly warn that naïve redaction can leave underlying text accessible—exactly the kind of risk that forces governments into conservative processes:

> “When someone redacts… by simply adding a layer, the original still exists.” citeturn12view2  
Source: `https://www.reddit.com/r/OSINT/comments/1pr23fq/bulk_file_review_aka_the_epstein_file_mega_thread/`

A related entity["organization","Hacker News","ycombinator news site"] discussion emphasizes UI/UX responsibility—tools must prevent “marker-style” redaction that leaves recoverable text embedded. citeturn1search0turn1search8turn0search9

### Trust in cloud AI is a blocker, not a footnote

On Hacker News, users articulate a “rule of thumb” that mirrors government guidance: do not put proprietary/secret material into general chat boxes; some redact but still worry about what’s captured. citeturn12view3

Direct quotes (≤25 words each):

> “Rule of thumb: Do not enter anything that is proprietary into that prompt text box!” citeturn12view3  
Source: `https://news.ycombinator.com/item?id=46052097`

> “I redact but worry… I haven’t checked dev tools to see if all input is recorded…” citeturn12view3  
Source: `https://news.ycombinator.com/item?id=46052097`

This supports a core positioning claim: **the product is not “AI for fraud” alone—it’s “AI for fraud that can be used inside restricted trust boundaries.”** citeturn12view3turn14view2turn14view0

### Whistleblowers explicitly worry about evidence admissibility and protection

A long-running whistleblower AMA (while anecdotal) surfaces a consistent requirement: evidence must be kept protected and admissible—your “export complaint-ready case files” feature maps to this. citeturn23view0turn13view0

> “It’s important that you keep evidence in a protected place that will be admissible in court.” citeturn23view0  
Source: `https://www.reddit.com/r/IAmA/comments/6v2qyi/iama_a_federal_government_whistleblower_i_blew/`

### What was not findable in public sources

Public Slack/Discord investigator complaints are difficult to use as evidence because most Slack/Discord content is not indexable or is access-controlled. A proxy signal is that **modern “document-heavy” compliance tools increasingly ship as Slack/Discord bots** (e.g., the Devpost “Northstar” example uses a Discord workflow), which suggests where users want the work to live—but it is weaker than direct investigator quotes. citeturn7search0

## Procurement signals and policy guidance

### US procurement signals

A particularly strong signal is **direct spending on automated redaction**: an HHS FOIA redaction pilot described as a sole-source procurement for an AI/LLM redaction tool, including a stated contract value and an explicit motivation to cut FOIA litigation costs. citeturn16view0

Key facts from the procurement summary:
- Estimated contract value: **$3,678,300** (pilot) citeturn16view0  
- Stated driver: reduce FOIA litigation costs (**$14.1M annually**, per the page summary) citeturn16view0  
This is an unusually direct “ROI framing” you can reuse in pitch language (time saved, risk reduced, litigation avoided). citeturn16view0

Separately, the existence of a FOIA/eDiscovery cloud platform solicitation that covers the **full FOIA lifecycle—intake through review/redaction/production/archival—**signals that governments procure end-to-end workflows, not point tools. citeturn9search0

### Courts and justice systems are actively modernizing digital evidence handling

A state court system’s RFI explicitly seeks **implementation and ownership costs** for a cloud-based digital evidence management system used by all trial courts, and calls out evidence lifecycle needs including receiving/storing/sharing/publishing/archiving exhibits with role-based security controls. citeturn17view1

That RFI also reveals a realistic procurement rhythm: legislative/budget cycles, multi-year completion windows, vendor demos, and off-the-shelf preference. citeturn17view1

A county IT plan similarly frames a “Courts Digital Evidence Management System” around secure, centralized evidence lifecycle management, traceability, integrity, and time/cost savings. citeturn17view2

These sources jointly imply a wedge: **your product can begin as the “AI evidence layer” that exports into existing DEMS/case systems**, rather than replacing them. citeturn17view1turn17view2

### UK policy guidance on GenAI reinforces the “secure boundary” story

UK Cabinet Office guidance to civil servants is explicit:

> “Never put sensitive information or personal data into these tools.” citeturn14view2  
Source: `https://www.gov.uk/government/publications/guidance-to-civil-servants-on-use-of-generative-ai/guidance-to-civil-servants-on-use-of-generative-ai`

This provides a clean “why now”: **the need is not just AI capability; it’s AI + allowable governance + safe handling.** citeturn14view2

### Japan policy and procurement guidance makes “confidential info handling” a first-class constraint

Japan’s Digital Agency procurement/utilization guideline classifies procurement types and explicitly assumes that some generative AI uses should not involve confidential information unless requirements/contracts are put in place. citeturn14view0

It also warns that if an agency inputs prompts containing retained personal information and the provider uses that personal information for purposes beyond answering the prompt (e.g., machine learning), it may violate Japan’s personal information protection regime. citeturn14view0

This is highly supportive of your “confidential-computing-backed isolated workspaces + clear data-handling guarantees” positioning. citeturn14view0

### “Confidential computing” is an established security concept, not marketing

NIST’s Hardware-Enabled Security report explicitly defines “confidential computing” as protecting cloud data “while in use,” using hardware features to isolate and process encrypted data in memory, and highlights threats like “compromised cloud administrators.” citeturn14view1

That framing is exactly what you need to justify why regulated organizations care now: **they want AI’s productivity gains, but policy and threat models now treat “data-in-use” as the next trust boundary.** citeturn14view1turn14view2turn14view0

## Competitor landscape and gaps versus your product

The market is fragmented across four layers: (1) government AI workflow platforms, (2) investigation/data integration platforms, (3) confidential computing/confidential AI runtime vendors, and (4) compliance/redaction point tools. Your concept is compelling precisely because it **composes these layers into an investigator-native workflow** (tip → evidence → graph → case file) and makes “trust” legible through verifiable isolation and auditability. citeturn13view0turn14view1turn20view0turn20view1turn19view0turn18view0

### Competitor map

| company | category | buyer | core capability | government relevance | gaps vs. your product |
|---|---|---|---|---|---|
| entity["company","Scale AI","ai agents for gov workflows"] | public-sector agentic workflow layer | defense/public-sector teams | mission-critical AI agents for public sector workflows (“Donovan”) | strong proximity to “document-heavy government ops” | not purpose-built for *fraud case assembly* + complaint-ready exports; confidential-compute guarantees depend on deployment details citeturn4search0turn4search4turn4search16 |
| entity["company","Palantir Technologies","gov data platform & aip"] | government/enterprise data platform | governments + critical industries | ontology-driven AI + data operations; AI platform connects generative AI to operations | extremely relevant for investigations and sensitive contexts | heavy platform; not a “tight evidence workspace” for tip-driven case building; can feel like “platform first” rather than “case file first” citeturn21view0 |
| entity["company","Fortanix","confidential ai security"] | confidential AI infrastructure | enterprises; regulated data owners | TEEs + attestation + secure key release for AI workloads | highly relevant as the “trust layer” for sensitive workloads | does not ship investigator UX: intake/triage, evidence graph, redaction workflow, complaint packet authoring citeturn20view1 |
| entity["company","Evervault","secure enclaves platform"] | enclave runtime for app workloads | teams needing sensitive-data compute | deploy Docker into enclaves; attestation; constrained execution | strong building block for “isolated evidence workspace” compute | requires you to build the investigator product + workflows; not a fraud/evidence product by itself citeturn20view0 |
| entity["company","Opaque Systems","confidential ai platform"] | confidential agentic workflows platform | enterprises | confidential AI platform; verifiable privacy; agentic workflows + audit reports | relevant for deploying sensitive agent systems | again, platform-level; does not inherently solve the “complaint-ready case file” workflow and investigator ergonomics citeturn19view3turn4search6 |
| entity["company","Anjuna Security","confidential ai clean rooms"] | confidential clean rooms | enterprises with sensitive data sharing | confidential clean rooms / secure data collaboration | relevant to cross-org evidence sharing and privacy | not an evidence UX; lacks purpose-built redaction/entity graph/case packaging experience citeturn3search7turn3search11 |
| entity["company","AIVory","ai code compliance scanning"] | AI coding compliance | dev teams using coding agents | MCP server scans AI-generated code for compliance/security standards | tangential: demonstrates “compliance guardrail” pattern | not in evidence/FOIA/fraud workflow; your product’s compliance is “data handling & disclosure,” not code scanning citeturn18view0 |
| entity["organization","Devpost","hackathon platform"] project: Northstar | hackathon prototype (doc auditing) | SMB compliance teams | multi-agent pipeline: PDF analyze → audit report; Discord bot | shows demand for “PDF-in → report-out” | generic dashboard/report shape; not trust architecture; not fraud case assembly | citeturn7search0 |
| Devpost project: Folio | hackathon prototype (data restructuring) | enterprises “AI-native” ambitions | restructures data; D3 graph visualization; human-in-loop verification | validates “graph UX helps make complexity legible” | not about fraud/evidence; not about sensitive cloud AI trust boundary | citeturn24view0 |
| Devpost project: Opticon | hackathon prototype (VM orchestration) | teams running agents with computer-use | multi-agent orchestration with separate VMs; “hard security wall” concept | conceptually aligned to isolation | not evidence/fraud; no complaint-ready outputs; not confidential computing assurances | citeturn24view1 |
| entity["company","Blaxel","ai agent sandbox platform"] | agent sandbox + hosting | teams building agents | fast secure sandboxes; MCP server hosting; agent hosting | useful for isolated “case workspaces” and tool-use award | not “confidential computing” per se; you must translate isolation into buyer-legible guarantees | citeturn18view2turn6search15 |
| entity["company","Crustdata","b2b data api provider"] | enrichment data APIs | B2B data users | company + people enrichment APIs (and social posts API) | useful for entity enrichment (corp structures, owners, directors) | not an evidence workspace; must be integrated as an enrichment module | citeturn18view3turn5search5 |
| entity["company","Shisa.AI","japanese english llm provider"] | Japanese/EN model provider | teams shipping in Japan | bilingual Japanese-English models | relevant if demo includes JP documents / bilingual export | not core evidence workflow; best used as summarizer/translator component | citeturn6search2 |
| entity["company","Unbound","ai gateway for agents"] | AI gateway + governance | enterprises using AI apps/agents | route/redact requests by sensitivity; secret detection; route to private LLMs or confidential computing infra | directly supports “policy gate + redaction + routing” story | not the investigator-facing evidence graph + case packet; but a strong “guardrail layer” in your demo | citeturn19view0 |

## User workflows and pain points

A realistic investigator / fraud-hunter workflow (especially for tips, public records, and corporate fraud cases) looks like a pipeline of **intake → triage → extraction → structuring → synthesis → packaging**. YC describes this in the context of insider tips and qui tam/FCA cases, emphasizing that today it can take “months or years” of manual document pulling and case building. citeturn13view0turn22search2turn22search4

In parallel, FOIA and court evidence workflows demonstrate the same structural bottleneck: **documents and evidence arrive in varied formats, require secure handling, and must survive adversarial scrutiny** (redaction correctness, chain-of-custody, integrity). citeturn12view0turn17view1turn17view2turn12view2

### A synthesis of the “evidence work loop”

| workflow step | what happens today | pain point you can target | supporting evidence |
|---|---|---|---|
| Intake | tip comes in via email/form/hotline; attachments are messy PDFs | triage is slow; sensitive data handling unclear at first touch | YC tip-driven framing citeturn13view0 |
| Document prep | OCR, indexing, basic labeling | manual setup is time-consuming; repeated for every case | persistent “manual” friction in FOIA/legal contexts citeturn12view1turn12view0 |
| Redaction | remove PII/PHI/investigation-sensitive details | manual redaction is slow; “fake redactions” can leak; agencies resort to print/scan | FOIA + OSINT warnings citeturn12view0turn12view2 |
| Entity extraction | pull names, orgs, addresses, accounts, contracts, dates | unreliable extraction from low-quality scans; context loss | Donovan doc-heavy difficulty described; reliance on specialized doc processing citeturn4search16 |
| Relationship building | connect entities; infer ownership chains | “knowledge is in the binder,” not queryable; graph construction is manual | YC calls for tracing opaque structures; Folio validates graph UX value citeturn13view0turn24view0 |
| Timeline + narrative | produce coherent story with citations to exhibits | today largely manual memo-writing | “complaint-ready” packaging is core YC request citeturn13view0 |
| Export | compile exhibits + narrative + redaction log + provenance | repetitive work; format must match filing norms | whistleblower concern about admissible/protected evidence citeturn23view0 |
| Trust boundary | decide what can be sent to AI systems | users self-censor; government guidance says “never” input sensitive info | HN fears + UK guidance + Japan procurement guideline citeturn12view3turn14view2turn14view0 |

## Proof-of-concept feasibility for a hackathon demo

### What can be real vs simulated in one day

A one-day demo should optimize for **believability + crisp UX** over full cryptographic correctness. The trick is to clearly label what is “verified” vs “mocked,” while still teaching the judge why confidential computing matters (threat model: cloud admins / co-resident workloads / accidental leaks). NIST explicitly describes that confidential computing protects data in use and is motivated by risks including compromised administrators. citeturn14view1

**Realistic to implement (ship-quality demo):**
- PDF upload + text extraction (even if via a robust library and/or a hosted OCR endpoint).
- Entity extraction (LLM + regex assist) + normalization.
- PII detection + auto-redaction overlays + “redaction review” UI.
- Evidence graph (D3 / force graph) + timeline view.
- “Complaint-ready” export: a single PDF/HTML packet with sections (Allegation summary, Key entities, Timeline, Exhibits, Redaction log).

**Best to simulate (but make legible):**
- Hardware attestation “green check” with a real-looking attestation report artifact.
- “Key release after attestation” semantics (show a locked/unlocked case key).
- “No cloud admin can see your data” (explain with an attestation + enclave boundary visual).

This is consistent with NIST’s definitions (TEE = processor-protected enclave; confidential computing protects data while in use) and with commercial enclave platforms emphasizing attestation. citeturn14view1turn20view0

### Suggested sponsor-tool integrations

The hackathon sponsor tools can be mapped to concrete demo moments and award criteria (“tool use”):

**Blaxel** (isolated compute for analysis agents)  
Blaxel positions sandboxes and MCP server hosting for agent workloads. Use it as “case workspace isolation”: each investigation spins up a sandbox that runs extraction + graph building, producing artifacts. citeturn18view2turn6search15  
Implementation: deploy an MCP tool server on Blaxel that exposes `extract_entities`, `redact_pii`, `build_graph`, `export_casefile`; run background batch jobs to process PDFs asynchronously. citeturn18view2

**CrustData** (entity enrichment)  
CrustData’s Company Enrichment API can enrich company domains/names into structured profiles and related metadata, useful for “tracing corporate structures” as YC asks. citeturn18view3turn13view0  
Implementation: when user selects an org node in the graph, call enrichment and attach a “Profile” panel; record provenance (“enrichment source: CrustData”). citeturn18view3

**Shisa** (Japanese-English summarization/translation)  
Shisa provides bilingual Japanese-English models; use this if your demo includes Japanese procurement documents or bilingual outputs (highly legible in Tokyo). citeturn6search2  
Implementation: add a “Translate to EN / JP” toggle for summaries and exported packet.

**Cactus Compute** (voice intake or on-device assist)  
Cactus markets “on-device AI with cloud fallback” and can route transcription across on-device vs cloud; this can become your “tip hotline” feature. citeturn19view2  
Implementation: record a 10-second “tip” voice note → transcribe → auto-create an investigation case → attach audio transcript as Exhibit A.

**Unbound** (policy gate + redaction + routing)  
Unbound’s docs explicitly describe an “AI Gateway” that can redact/route by sensitivity and route to private LLMs or confidential computing infrastructure. citeturn19view0  
Implementation: put Unbound between your UI and any LLM calls; show a “Policy decision” panel: “Detected PII → redacted → routed to private model.” This directly addresses the UK/Japan “don’t input sensitive data” rule with an architectural answer. citeturn19view0turn14view2turn14view0

**Superset** (internal build acceleration)  
Superset is designed to run many coding agents in parallel with worktree isolation. Use it to accelerate shipping, not as part of the product. citeturn19view1  
Implementation: split tasks: UI graph, export engine, PII logic, ingestion pipeline. Each runs in its own worktree; merge late.

### Mermaid flowchart for the product flow

```mermaid
flowchart TD
    A[Tip intake: web form / email / voice note] --> B[Case created: isolated "evidence workspace"]
    B --> C[Ingest PDFs + attachments]
    C --> D[Extract text + layout + tables]
    D --> E[Detect PII/PHI + redact suggestions]
    E --> F[Human review: approve/redact/undo]
    F --> G[Entity extraction + normalization]
    G --> H[Evidence graph + timeline]
    H --> I[Analyst notes + auto-cited narrative]
    I --> J[Export complaint-ready packet]
    B --> K[Trust layer: attestation-style UI + audit log]
    K --> J
```

### Practical demo trick: make “trust” visible

Because “confidential computing” is abstract, the demo needs a **single, visual moment** where trust becomes legible. Two good anchors:

- A “redaction correctness” warning card (“don’t do blackout layers”) grounded in real community concerns. citeturn12view2turn1search8  
- A “policy gate” moment grounded in government guidance (“never input sensitive info”) and shown as a system decision rather than a user’s burden. citeturn14view2turn19view0

## Market and buyer economics

### Who pays

YC explicitly names the initial buyer set as **whistleblower law firms, state attorneys general, and inspectors general**—and frames the output as complaint-ready filings, not dashboards. citeturn13view0

Adjacent buyers with active budgets include:
- FOIA/public-records offices (document processing + redaction). citeturn12view0turn16view0  
- Courts and justice systems modernizing digital evidence lifecycle tooling. citeturn17view1turn17view2  
- Agencies procuring end-to-end FOIA/eDiscovery platforms covering intake→review→redaction→production. citeturn9search0  

### Why they care now

The “why now” is supported by:
- Government concern about *improper payments* and fraud losses at scale; GAO reports **$162B in improper payments in FY2024** across federal programs. citeturn22search0turn22search6  
- DOJ reporting very large False Claims Act recoveries and record qui tam filing volumes (FY2024: $2.9B; FY2025: $6.8B; 1,297 qui tam suits filed in FY2025). citeturn22search2turn22search4  
- Policy constraints that block “just use ChatGPT” in government settings, pushing agencies toward governed, secure AI systems. citeturn14view2turn14view0

### Procurement timelines and go-to-market entry points

Court procurement artifacts show multi-year planning and budget cycles (RFI → appropriation → RFP → implementation), suggesting that **direct-to-government sales will be slow but sticky**. citeturn17view1turn13view0

A practical GTM ladder (framed as inference, consistent with the sources above):
- **Pilot with a whistleblower/qui tam law firm** (fewer procurement hurdles; high value per case) → then expand to state AG/IG. This matches YC’s named buyer set. citeturn13view0  
- **Sell into FOIA redaction units** as a “redaction + audit + export” module, then expand into broader evidence workflows; the HHS pilot shows real dollars. citeturn16view0turn12view0  
- **Partner/plug into existing DEMS/case systems** rather than replacing them; court documents show DEMS procurement and a desire for APIs/integration. citeturn17view1turn17view2  

## Risks, objections, and a concrete next plan

### Key risks and mitigations

**Redaction failure risk (legal/ethical):** If the system produces incorrect redactions, it can leak sensitive information or compromise cases. This concern is repeatedly highlighted in OSINT and broader public threads warning about layer-based “fake redactions.” Mitigation: (1) redaction verification step, (2) immutable redaction log, (3) “sanitize/export” hardening, (4) human approval gate. citeturn12view2turn12view0

**Policy “you can’t use cloud AI” objection:** UK guidance says never input sensitive data into generative AI tools; Japan guidance similarly warns about personal info handling and provider reuse. Mitigation: (1) policy gateway + routing, (2) private models, (3) verifiable compute boundary story (attestation UX), (4) zero retention settings. citeturn14view2turn14view0turn19view0

**Confidential computing credibility risk:** If you over-claim enclave properties without real attestation, sophisticated judges may push back. Mitigation: be explicit in the video: “Today: simulated attestation UI; Future: enclave-backed runtime using TEE/attestation patterns described by NIST.” citeturn14view1turn20view0

**Procurement friction:** Government buying is hard; this is explicitly acknowledged by YC in its “AI for Government” commentary. Mitigation: start with buyers who already win cases and have high willingness to pay (law firms), and show export/integration into existing systems. citeturn13view0turn13view0

### A 48-hour research and build checklist

#### Diego — market/competitor deep-dive

| time box | deliverable | what to extract | success criteria |
|---|---|---|---|
| 2 hours | “buyer map” one-pager | YC-named buyers + adjacent buyers; motivations and constraints | a list of 5 buyer personas + what triggers purchase citeturn13view0turn16view0turn17view1 |
| 3 hours | procurement slide | summarize 3–5 procurement artifacts (FOIA pilot, DEMS RFI, etc.) | clear “gov already pays for this” story citeturn16view0turn17view1turn17view2 |
| 3 hours | competitor teardown | which layer each competitor sits in; what they don’t do | crisp differentiation statement: “end-to-end case file + verifiable trust” citeturn21view0turn20view1turn20view0turn19view0 |
| 2 hours | ROI math sketch | back-of-envelope: hours saved per case; litigation cost avoided | 2–3 numbers you can say confidently on video (anchored to HHS pilot cost + FOIA costs) citeturn16view0 |

#### You — use-case, product flow, video, visuals

| time box | deliverable | what it should contain | success criteria |
|---|---|---|---|
| 90 minutes | “emotionally legible” story | one case narrative: “tip → harm → proof” (e.g., medical billing fraud) | a story that a judge can repeat in one sentence citeturn13view0turn22search0turn22search4 |
| 2 hours | product flow storyboard | 6–8 frames: upload → redact → graph → export | every frame shows an artifact (graph, timeline, packet) citeturn13view0turn24view0 |
| 2 hours | demo video shot list | what’s on screen + what’s spoken; where “trust” appears | one unmistakable “trust moment” (policy gate / attestation badge) citeturn14view2turn19view0turn14view1 |
| 2 hours | visual system | color/type/layout for graph, timeline, “case packet” export | looks like an investigation tool, not a dashboard template (Folio-style clarity) citeturn24view0 |

### Mermaid Gantt timeline for the 48-hour plan

```mermaid
gantt
    title 48-hour research + build plan
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d %H:%M

    section Align on narrative
    Pick 1 case story + dataset          :a1, 2026-03-08 14:00, 2h
    Define "trust moment" in demo        :a2, after a1, 1h

    section Prototype core pipeline
    PDF ingest + extraction              :b1, 2026-03-08 17:00, 4h
    PII detect + redaction review UI     :b2, after b1, 4h
    Entity extraction + normalization    :b3, after b1, 3h
    Graph + timeline visualization       :b4, 2026-03-09 09:00, 5h
    Export complaint-ready packet        :b5, after b4, 3h

    section Trust + governance layer
    Policy gateway + routing (Unbound)   :c1, 2026-03-09 12:00, 2h
    Attestation-style UI (simulated)     :c2, after c1, 2h
    Audit log + provenance stamps        :c3, after c2, 2h

    section Pitch assets
    1-page slide + script                :d1, 2026-03-09 15:00, 2h
    Record + edit 90s video              :d2, after d1, 3h
```

### One-page slide-ready summary

**Title:** Verifiable Evidence Workspace for Government Fraud Investigations

**Problem:** Fraud investigations and FOIA/evidence workflows are document-heavy and slow. Users manually process messy PDFs, redact sensitive data, and still can’t safely use cloud AI. citeturn13view0turn12view0turn12view3turn14view2

**Solution:** A secure AI evidence workspace that ingests tips + PDFs, extracts entities, auto-redacts PII, builds an evidence graph + timeline, and exports a complaint-ready case file—inside an isolated, auditable environment. citeturn13view0turn14view1

**Why now:**  
- GAO reports massive improper payments (FY2024 $162B). citeturn22search0turn22search6  
- DOJ reports record FCA activity and large recoveries, with record qui tam filings. citeturn22search4turn22search2  
- Governments are explicitly told not to input sensitive data into general GenAI tools; they need governed AI. citeturn14view2turn14view0  

**Differentiation:** Competitors are either (a) heavy platforms, (b) enclave/runtime builders, or (c) redaction point tools. We fuse the full investigator workflow plus a trust layer that makes security legible at the UX level. citeturn21view0turn20view0turn20view1turn13view0

**Demo:** Upload a messy PDF bundle → approve redactions → see entities + relationships → export a structured complaint packet with citations + redaction log. citeturn13view0turn12view0turn12view2

**Business:** Start with whistleblower/qui tam law firms; expand to state AGs/IGs and agencies procuring evidence/redaction systems. citeturn13view0turn16view0turn17view1

### 90-second demo video script

**0–10s (hook, emotional legibility)**  
VO: “A whistleblower sends a tip and 200 pages of messy PDFs. Today, turning that into a court-ready complaint takes months.” citeturn13view0turn22search4  
On-screen: Inbox “New Tip” + drag-and-drop “PDF bundle”.

**10–25s (the product in one breath)**  
VO: “We built a secure AI evidence workspace: it extracts entities, auto-redacts PII, maps relationships, and exports a complaint-ready case file—without pushing sensitive data into unsafe AI tools.” citeturn13view0turn14view2turn14view1  
On-screen: Case workspace opens.

**25–40s (redaction moment: credibility)**  
VO: “Redaction is where cases go to die. Agencies literally print and rescan to be safe.” citeturn12view0  
On-screen: Auto-highlighted PII → reviewer toggles approve/deny → “Redaction log created”.

**40–55s (graph + timeline: the wow)**  
VO: “Now the evidence becomes navigable: entities, relationships, and a timeline built directly from the documents.” citeturn13view0turn24view0  
On-screen: D3 graph animates in; click node → reveal exhibits.

**55–70s (trust layer: make it legible)**  
VO: “And because government can’t just paste sensitive data into chatbots, every model call goes through a policy gateway that redacts and routes by sensitivity.” citeturn14view2turn19view0  
On-screen: “Policy decision: PII detected → redacted → routed to approved model.”

**70–85s (export: complaint-ready)**  
VO: “One click exports a complaint-ready packet: narrative, citations to exhibits, and the redaction audit trail.” citeturn13view0turn23view0  
On-screen: “Export Case File” → PDF download.

**85–90s (close: why it matters)**  
VO: “Make fraud recovery 10x faster—and return billions to taxpayers.” citeturn13view0turn22search4turn22search0