# sabrina1: REAP Consultant Roster application

This repository holds Sabrina Meninno's application to the **Risk-informed Early Action Partnership (REAP) Consultant Roster**. That is vacancy **S19215**, posted by IFRC on 19/11/2026 and closing on **18/12/2026**. The role is home-based, for up to 30 working days per assignment.

It contains no software. Every file is a document, and all of them are stored with Git LFS. After cloning, run `git lfs pull` to download the real files.

## Contents

| File | What it is | Size |
|---|---|---|
| `Job details_ Risk-informed Early Action Partnership (REAP) - Consultant Roster.pdf` | Vacancy notice, saved from the IFRC careers site | 5 pp. |
| `Sabrina_Meninno_CV_2026-12.docx` | CV (revised December 2026) | ~6 pp. |
| `cv/Sabrina_Meninno_CV.pdf` | Redesigned CV with the same content: dark header, sidebar, timeline. Source is `cv/cv.html`; rebuild with `node cv/build.js` (needs Playwright) | 4 pp. |
| `cv/Sabrina_Meninno_REAP_Expertise_Statement.pdf` | Expertise statement in the same design as the redesigned CV, with the same text as the Word statement. Source is `cv/statement.html`; `node cv/build.js` builds both PDFs | 2 pp. |
| `Sabrina_Meninno_REAP_Expertise_Statement_v3.docx` | Expertise statement that replaces a cover letter. The call limits it to **2 A4 pages** | 2 pp. |
| `Workshop_risorse_idriche_report.pdf` | GreenAdapt2Extremes workshop report, in Italian (work sample) | 27 pp. |
| `Annexes_v2IOC.zip` | 35 deliverables from the EU–IOC / UNDRR Indian Ocean EWEA assessment (work sample) | 49 MB |

## 1. The vacancy

REAP is a partnership hosted by IFRC. Its members come from the climate, humanitarian and development communities. It is starting its **2030 strategy** phase, which puts weight on two things: being led by climate-vulnerable governments through regional intergovernmental organisations, and having Partners take ownership of the work. The roster is a pool of consultants with expertise in early warning–early action (EWEA), anticipatory action and pre-arranged financing.

**What applicants must submit:** a CV, plus a document of at most 2 pages that covers:

1. A ranking of the four EWEA pillars, from 1 to 4.
2. A ranking of the EWEA foundational elements: policy and institutions, community engagement, finance, and M&E, plus "Other".
3. Technical skills.
4. Key projects.
5. Up to 5 publications.
6. Up to 5 consultancies or research activities.
7. Languages, availability (short-term or long-term), and anything else relevant.

## 2. Candidate profile (from the CV)

- **Background:** environmental engineer. PhD from the University of Trento (2015) on gravity-driven granular flows. M.Sc. and B.Sc. from Sapienza University of Rome, both cum laude. Over 15 years of research and technical work.
- **Career path:**
  - Geotechnics and geohazards: rockslide early warning at Sapienza (2011), snow avalanches for the Province of Trento (2012).
  - Postdoctoral research in fluid mechanics and hydraulics: Trento (2015–16), IST Lisbon (2016–18), then independent researcher in Berlin (2018–20).
  - Coastal climate risk for the Veneto Region on the Interreg "Change We Care" project (2020–21).
  - **Since March 2021:** EWS and disaster risk management researcher at **CIMA Research Foundation** in Savona, Italy.
- **EWEA portfolio since 2021:**
  - PPRD East 3 & 4 for DG ECHO: EWS work package lead, then Deputy Team Leader.
  - IPA Floods and Fires for DG ECHO.
  - IOC / UNDRR assessment of early warning systems in four Indian Ocean island states.
  - IT-Alert, Italy's public alert system.
  - ARISTOTLE for DG ECHO: forest-fire duty officer and impact-based forecasting for Ukraine and Sudan.
  - SAILOR, MISA, PROTERINA 4 Future, GreenAdapt2Extremes, an AICS project in Viet Nam, and reviewing for CLIMAAX.
- **Hazards covered:** floods, drought, wildfires, snow avalanches and landslides.
- **Languages:** Italian (native), English (fluent), German (B2, Goethe certificate), Portuguese (A2).
- **Tools:** Python data stack, GIS, HEC-RAS, SWMM, Matlab and R.

## 3. Expertise statement (v3)

**Pillar ranking:**

1. Preparedness and anticipatory action
2. Risk knowledge
3. Monitoring and forecasting
4. Warning dissemination

**Foundational elements ranking:**

1. Policy and institutional arrangements
2. M&E
3. Community engagement
4. Finance. The statement describes this as assessment-level experience, with a growing focus on linking operational preparedness with pre-arranged financing.

Under "Other" it lists cross-pillar system assessment, operational validation, capacity development and regional cooperation.

**Key projects:** PPRD East 3 & 4, RDRM-IO (Indian Ocean), IPA Floods and Fires, IT-Alert and PROTERINA 4 Future. For Madagascar, the statement says she observed how humanitarian anticipatory action arrangements interact with national contingency plans during consultations and the national SIMEX.

**Publications:** five, the maximum allowed. They are a 2026 SISC conference presentation, the 2026 CIMA guidelines on simulation exercises, a 2023 ECMWF Newsletter article, the 2023 IPA Floods and Fires criteria for EWEA links, and the PPRD East 3 wildfire EWS and EWEA guidelines she coordinated.

**Consultancies:** five, listed by name only.

**Strengths compared with the call:**
- The statement answers every heading in the call and fits on 2 pages. I checked this by rendering it with LibreOffice.
- Its two lead strengths, anticipatory action and policy or institutional arrangements, are close to REAP's 2030 priorities.
- The IOC work is a regional intergovernmental case, which matches the strategy's focus on working through regional organisations.
- It states plainly that finance experience is limited.

## 4. Supporting material

### `Annexes_v2IOC.zip`: Improving Early Warning for Early Action in four Indian Ocean Island States

This is an EU–Indian Ocean Commission programme, "Resilience Building and Disaster Response Management in the Indian Ocean" (RDRM-IO). UNDRR implemented it in 2023–2025, with CIMA, RCMRD and UNU-EHS as partners. It covered Madagascar, Comoros, Mauritius and Seychelles.

| Group | Contents |
|---|---|
| Ch8_1–2 | Project summary sheet (objectives, mapped to the MHEWS pillars) and a large one-page graphic |
| Objective 1 (D1.2–D1.3) | Concept note and report from the October 2023 inception consultation |
| Objective 2 (D2.3–D2.4) | Country meeting notes, the **EW-EAS methodological guidance note** (Feb 2024), assessment templates in English and French (xlsx), and an IT-infrastructure checklist |
| Objective 3 (D3.1–D3.4) | Preliminary country analyses, mission reports for all four countries, Madagascar consultations, **EW-EAS assessments** for Madagascar (EN/FR) and Seychelles, ICT assessments for all four countries, and a Comoros note on making the early warning system (SAP) operational |
| Objective 4 (D4.2–D4.4) | TTX/SIMEX concept notes and reports for Madagascar (EN/FR) and Seychelles, and short policy briefs |

Sabrina Meninno is named in 7 of the annexes. They are the Madagascar and Seychelles meeting notes, the Madagascar consultations, the Seychelles TTX report, and three documents that cite her 2023 EW–EA criteria as the basis of the method (the guidance note and the English and French Madagascar assessments). Partners wrote several of the other annexes, such as the RCMRD reports on Seychelles and Mauritius and the UNU-EHS SIMEX reports.

### `Workshop_risorse_idriche_report.pdf`

This is the GreenAdapt2Extremes report on two stakeholder workshops in the Aosta Valley, held in May 2025 and February 2026. Its title translates as "Water resource use and management and adaptation policies in the Aosta Valley". It covers flood and drought impact webs, a shared 2050 vision for the region (the "Carta di Quart"), 14 priority risks, a multi-criteria analysis of adaptation measures, and a preview of the third workshop on adaptation pathways. One of the measures is better emergency plans and alert procedures.

## 5. Status before submitting (deadline 18/12/2026)

**Still open:**
1. **`Annex_Ch8_2.pdf` is damaged.** It is 15.6 MB but has no cross-reference table or trailer, so standard readers can't open it. Re-export it from the source, or leave it out.
2. **The workshop report is only in Italian.** If it goes to IFRC, add a one-paragraph English summary.
3. **The annex bundle is large.** It is 49 MB with 35 files, including EN/FR duplicates. Check the IFRC portal's upload limits. A short set might be enough: the guidance note (D2.3), the Madagascar assessment in English (D3.3), the Madagascar SIMEX report in English (D4.4) and the short briefs (D4.3).
4. **Optional:** the statement could add one line of scope for each of the five consultancies.

**Done (December 2026 revision):**
- **Statement:**
  - Availability now reads "Available for both short-term and long-term assignments, home-based, with availability for missions."
  - It now cites the CV's figures (18 countries, 20 simulation exercises, more than 70 institutions).
  - IT-Alert replaces GreenAdapt2Extremes in the key projects.
  - PPRD East now covers six countries.
  - Five publications.
- **CV and statement now agree:** the CV backs up every claim in the statement, including M&E, the Italian Red Cross collaboration and the IBF protocols. In both documents, the Madagascar anticipatory-action work is now described as observed rather than analysed.
- **Official project name:** both documents now use "RDRM-IO" (EU / Indian Ocean Commission, implemented by UNDRR). The CV entry mentions the September 2024 Madagascar SIMEX.
- **Layout:**
  - The page count in the header is automatic, so it no longer shows "5 / 4".
  - "Relevant projects" now comes right after the profile.
  - Section headings stay on the same page as the line after them.
- **CV content:**
  - New headline: "Environmental Engineer, EWEA and DRM".
  - "Over 15 years" of experience, in both documents.
  - Figures for the CIMA role: 18 countries, 20 simulation exercises, more than 70 institutions and actors.
  - Pre-2012 roles cut to one line each.
  - Technical skills now lead with early warning–early action.
  - B.Sc. and M.Sc. advisors removed.
  - The email link goes to a personal address.
- **Corrections:**
  - Typos fixed.
  - MISA dates corrected to Sept 2022 – July 2023.
  - Stream-gauging lecturer corrected to Prof. Roberto Ranzi.
  - Reference formatting fixed, and the PARAmount handbook now credits the project as author.
  - Date styles standardised.
  - The publications heading is now "Publications and presentations".
  - The GDPR line cites Regulation (EU) 2016/679.
- **File renamed:** the CV is now `Sabrina_Meninno_CV_2026-12.docx`.
