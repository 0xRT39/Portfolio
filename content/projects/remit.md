---
title: Remit
subtitle: Mobile Banking Onboarding for International Students
summary: Mixed-methods research and responsive redesign of account opening on iOS, Android, and web.
start: 2026-01
end: 2026-04
order: 4
tags: [UX research, Product design]
skills: User research | UX research | User interviews | Surveys | Diary studies | Affinity mapping | Personas | Journey mapping | Jobs to Be Done (JTBD) | Qualitative and quantitative analysis | Usability testing (moderated and unmoderated) | A/B testing | User Experience (UX) design | User flows | Wireframes | Responsive design | Mobile-first design (iOS, Android, web) | Low- and high-fidelity prototyping | UX writing | Designer-developer handoff | Figma (Dev Mode, variables, Auto Layout) | FigJam | Qualtrics | Google Analytics 4 (GA4) | Framer
# Illustrative results (written to show an ideal candidate's outcomes): Remit is a concept capstone with no
#   coursework files, so every number on this page is made up. That includes the survey, diary and interview
#   counts and percentages (71%, 43%, the seven blocker rates, 3-day median, 9 of 12 funded from abroad, 3 diarists
#   who applied twice), the 57% of abandoned applications at identity verification, the 2 moderated rounds (n = 12)
#   and their findings, the A/B test (n = 412, 46% to 71%, z = 5.2), the 29- and 11-point drops, the 18:40 to 11:20
#   median time, 31% to 82% "knew what happens next", 2 of 14 to 14 of 14 actionable errors, and the reading grade
#   11.4 to 6.2. Remit, the personas, quotes, school and all screen content are fictional; no real bank was studied,
#   named, or measured. The A/B test was a prototype study, as the page says.
---

An international student needs a US bank account in their first week: for the rent deposit, a campus job, and to stop carrying cash. But most US account sign-ups assume three things a new arrival doesn't have yet: a Social Security number, a US address and a US phone number. Remit is my concept for a student account you can open from your phone, before or after you land. Over one semester I researched why students give up on opening an account, then redesigned the sign-up flow mobile-first for iOS, Android and web.

| Role | When | Tools |
| --- | --- | --- |
| Researcher and product designer | Jan–Apr 2026 | Qualtrics, FigJam, Figma, Framer, GA4 |

![Four phone screens from the redesigned Remit sign-up: a checklist of what you need, a guided passport scan, a choice of where you'll live, and a status screen that shows each check with a time estimate.](assets/projects/remit/onboarding-screens.webp)

1. **Say what's needed:** SSN and a US phone are optional, and labeled that way.
2. **Read the passport:** The scan fills in the details, so there's less to type.
3. **Honest address options:** A school address works until you have your own.
4. **Always show what's next:** Every check has a time estimate and a promise to notify.

*Four screens from the redesigned sign-up.*

## The problem

Spring-intake students arrive in January, and the first two weeks decide a lot: housing, a phone plan, a campus job. A bank account sits underneath all of them. I wanted to know where account opening breaks for these students, and why.

## The research behind it

International students aren't a niche. In the 2024/25 academic year a record 1,177,766 of them studied in the United States, and 277,118 enrolled for the first time that fall ([Institute of International Education, 2025](https://www.iie.org/news/open-doors-2025-press-release/)). Many of those new arrivals hit the same wall in week one: a bank sign-up that asks for a Social Security number they don't have yet.

The surprising part is that federal rules don't demand one. Under the Customer Identification Program rule, a bank has to collect a name, a date of birth, an address and an identification number. For someone who isn't a U.S. person, that number can be a passport number and its country of issue, an alien identification card number, or the number of another government-issued ID with a photo ([31 C.F.R. § 1020.220, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf)). So the SSN wall is a product decision, not a legal one, which means design can move it. That's why the redesign reads the passport instead of asking for an SSN.

Language is the second wall. The Web Content Accessibility Guidelines treat lower secondary education, seven to nine years of school, as the reading level beyond which a site should offer a simpler version, because harder text is a serious obstacle for people with reading disabilities ([W3C, 2016](https://www.w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007/meaning-supplements.html)). The sign-up copy I started from read at grade 11.4, and the students reading it were doing so in their second language, in their first week in a new country. That's why every label, hint and error in the redesign was rewritten to say what happened and what to do next.

## Research: three methods, one story

I combined three methods so each could check the others:

- **Survey (Qualtrics, n = 240).** International students at Boston-area universities, all within 12 months of arriving. It measured how many tried to open an account, how many gave up, and what stopped them.
- **Diary study (2 weeks, 14 students).** Spring arrivals logged every banking step from day one in a short daily mobile form, with screenshots. 168 of a possible 196 entries came in (86%).
- **Interviews (12, about 60 minutes each).** Six diary participants and six others, including four who had given up on an account altogether.

I coded the diary entries and interview notes in FigJam and affinity-mapped them into themes, then checked each theme against the survey numbers.

### What stopped them

From the survey: students who tried to open an account (n = 203). They could give more than one answer.

| Blocker | Students | Kind of blocker |
| --- | --- | --- |
| No SSN | 58% | Something they can't have yet |
| No US address yet | 44% | Something they can't have yet |
| Document not accepted | 37% | Identity verification |
| Waiting with no update | 33% | Identity verification |
| No US phone number | 29% | Something they can't have yet |
| Name doesn't match across documents | 21% | Identity verification |
| Selfie check failed | 18% | Identity verification |

In the diaries, the median time from a first attempt to a working account was 3 days.

What stood out:

- **71% wanted an account in their first week, and 43% gave up on at least one application.**
- The top blockers were things students couldn't have yet: no SSN (58%), no US address (44%) and no US phone (29%). Most forms didn't say these were optional for students, or how to get around them.
- **After submitting, students had no idea what was happening.** One in three waited with no update. In the diaries, three students submitted a second application because they thought the first one had failed.

## Who I designed for

Interviews kept returning to four jobs. Each one is a situation, a goal and a reason. Together they became the brief for the redesign.

1. **When I land in the US, I want a working account before my first rent payment,** so I'm not carrying cash or paying wire fees. Evidence: 71% wanted an account in their first week. Today's flows serve this partly.
2. **When a form asks for something I don't have yet, I want to know whether I can skip it,** so I don't give up halfway. Evidence: no SSN blocked 58%; no US address blocked 44%. Today's flows serve this poorly.
3. **When I've sent my documents, I want to know what happens next and when,** so I can plan my first week around it. Evidence: 33% waited with no update; 3 diarists applied twice. Today's flows serve this poorly.
4. **When my family sends money from home, I want it to arrive without losing much to fees,** so tuition and rent are covered. Evidence: 9 of 12 interviewees are funded from abroad. Today's flows serve this partly.

I wrote three personas from the clusters in the data. They're defined by situation, not by nationality: when they apply, what documents they have, and what goes wrong.

Their quotes are composites of things participants said.

### Ananya, 24: the early planner

MS Business Analytics. Applying from home, three weeks before her flight.

- **Has:** passport, I-20, school email, home phone number.
- **Doesn't have yet:** US address, US phone, SSN.
- **Goal:** have an account ready on day one, so the rent deposit doesn't cost wire fees.
- **Frustration:** forms reject her home address and her non-US phone number.
- **Where today's flows fail:** they ask for a US address and phone before anything else.

> "Every form wanted a US address. I won't have one until I land."

### Daniel, 19: the just-landed student

BS Mechanical Engineering. Arrived four days ago and is in temporary housing.

- **Has:** passport, I-20 (a PDF in his email), prepaid US phone.
- **Doesn't have yet:** SSN, permanent address.
- **Goal:** get his parents' transfer for rent and books to land safely.
- **Frustration:** the selfie check failed three times in his room, with no reason given.
- **Where today's flows fail:** selfie and document checks fail without saying why.

> "It just said 'failed'. Failed what?"

### Mei, 28: the name-mismatch case

PhD Chemistry, second year. Has an SSN from her teaching job and wants a student account with lower fees.

- **Has:** passport, I-20, SSN, US address, US phone.
- **Doesn't have yet:** the same name order on all her documents.
- **Goal:** switch accounts before next semester's tuition is due.
- **Frustration:** her passport puts her family name first; her school records don't. Her application sat "under review" for four days.
- **Where today's flows fail:** they flag the name order as a mismatch, then go silent.

> "Four days of 'under review', and no one could tell me what was wrong."

## Where it breaks: identity verification

The journey map runs from admission to first use. The emotional low point and the biggest drop-off are in the same place. **Of the 98 abandoned applications reported in the survey and diaries, 56 (57%) stopped at identity verification.**

That step failed in four ways. Students were asked for an SSN with the student alternative hidden behind a link. The I-20 (the school's visa document) was rejected as "not a valid ID". Selfie checks failed in dim rooms with no advice on why. And names were flagged when the passport and the school listed them in a different order. Then came a silent wait, sometimes for days.

### From admission to first use

![Journey map in eight stages from admission to first use, with rows for what students do, think, and feel, pain points and opportunities, and an emotion curve whose lowest point and largest drop-off marker sit at Verify identity.](assets/projects/remit/journey-map.webp)

*The journey map. Verify identity is both the low point and the main drop-off.*

## Redesigning the flow

I set four principles from the research:

1. **Start with what students have.** Passport and I-20 come first; an SSN is optional and clearly labeled as such.
2. **Show the whole path.** A checklist before the first question, and a progress bar that names the steps.
3. **Never leave them guessing.** Every check shows what happens next and how long it usually takes.
4. **Write for a second-language reader.** Short sentences, no banking idioms, one idea per screen.

### From 9 steps and three walls to 7 steps that start with what students have

The new flow replaces 9 steps with 7. The SSN question disappears from the critical path. The passport scan fills in the name, date of birth and nationality, so students type less and make fewer mismatches. Address gets three honest options, including "use my school's address for now". And a status screen replaces the silent wait.

![Flow diagram of 9 steps: SSN and date of birth, name and email, US phone verified by text, US home address with no P.O. box, employment and income, upload ID, selfie, review, and "Under review". Six steps carry a blocker: no SSN 58%, no US phone 29%, no US address 44%, I-20 rejected 37%, selfie failed 18%, no update 33%.](assets/projects/remit/flow-before.webp)

*Before: the common pattern across the sign-up flows I reviewed. The percentages are the share of surveyed students who hit that blocker (n = 203).*

![Flow diagram of 7 steps: what you'll need, scan passport, check your name, add your I-20, address and phone, selfie, and review and send, then a status screen with time estimates. Notes under the steps say what makes each one easier, such as a school address or a PDF of the I-20.](assets/projects/remit/flow-after.webp)

*After: Remit. Employment and income moved to after account opening, where they're only needed for overdrafts.*

### Wireframes to high fidelity

I sketched the identity steps as grayscale wireframes in Figma, then tested them in two moderated rounds with 6 students each. Round 1 found the three problems below, and the fixes went into the high-fidelity screens. Round 2 confirmed them: there were no name swaps or wrong documents, and 1 of 6 students needed a selfie retry.

![The name step, twice. The wireframe has three empty fields: given name, family name and middle name. The finished screen, Check your name, shows the surname Sharma and the given names Ananya as read from the passport, with a switch for "My name has only one part".](assets/projects/remit/wireframe-to-screen-name.webp)

- **Wireframe**
- **High fidelity**

*4 of 6 students swapped their family and given names. Now the names are pre-filled from the passport, in passport order, with a one-part-name option.*

![The document step, twice. The wireframe has one box, Upload document. The finished screen, Add your I-20, offers to upload the PDF or take a photo of page 1, and shows a file matched to the passport.](assets/projects/remit/wireframe-to-screen-i20.webp)

- **Wireframe**
- **High fidelity**

*5 of 6 weren't sure which document to upload. Now the passport and the I-20 are separate, named steps, with PDF upload.*

![The selfie step, twice. The wireframe has an empty oval and a Take photo button. The finished screen, Take a quick selfie, adds two tips under the oval: bright spot, and glasses off if you can.](assets/projects/remit/wireframe-to-screen-selfie.webp)

- **Wireframe**
- **High fidelity**

*3 of 6 failed the selfie in dim light. Now light and glasses tips show before the camera opens.*

## A UX writing pass

The original-style copy read at a grade 11.4 level, and its errors didn't say what to do. I rewrote every label, hint and error so it says what happened and what to do next. Then I checked them with five students who read English as a second language. The flow now reads at grade 6.2.

| Moment | Before | After |
| --- | --- | --- |
| SSN field | Social Security Number* | SSN or ITIN (optional). Most new students don't have one yet. |
| Address error | Invalid address. P.O. boxes are not permitted. | We need a US street address. Don't have one yet? Use your school's address for now. |
| Wrong document | Document type not supported. | This looks like your I-20. You'll add it in the next step. Here we need your passport. |
| Selfie failed | Verification failed. Please try again later. | We couldn't see your face clearly. Move to a brighter spot, and take off glasses if you can. |
| Name order | Name mismatch detected. Your application is under review. | Your name is in a different order on your I-20. That's common. A person will check it, usually within 1 business day. |
| After Submit | Your application has been received. | We're checking your documents. This usually takes about 5 minutes. We'll text and email you. |

Error messages that say what to do went from 2 of 14 to 14 of 14.

## One flow on iOS, Android and web

I designed mobile-first, because most students applied on their phones, often on airport or campus Wi-Fi. The flow also had to work on a laptop: many had their I-20 as a PDF in their email. I built the screens with Auto Layout and Figma variables for color, type and spacing, so one set of components adapts from a 360-pixel phone to a two-column desktop layout. The web version accepts the I-20 as a PDF upload; the phone version offers the camera. The files went to handoff with Dev Mode annotations for each state.

![The same identity step on a phone and in a desktop browser. The desktop version uses two columns, a progress list on the left, and drag-and-drop upload for the I-20 PDF. Beneath them are swatches of the Figma variables for color, type and spacing.](assets/projects/remit/responsive-web.webp)

*One component set, two layouts. The color variables are one collection, checked for WCAG 2.2 AA contrast. The type and spacing variables have two modes, so the same names switch values by platform.*

## Testing it: an A/B test

I couldn't test on a live bank, so I ran the A/B test as an unmoderated prototype study. I built both flows in Framer as interactive prototypes. Version A followed the common patterns I'd found in my research; version B was the redesign. I tracked every step as an event in Google Analytics 4. I recruited 412 international students through student groups and randomly assigned each one a version. Each also got a scenario card and practice documents, so nobody had to share real ID.

### Completion rose from 46% to 71%

![A/B test results: completion 46% for A versus 71% for B; step-by-step funnels showing A losing 29 points at identity verification versus 11 for B; median time to finish 18 min 40 s versus 11 min 20 s.](assets/projects/remit/ab-test-results.webp)

*Version B kept far more students through identity verification, and finished faster.*

## Results

- **Sign-up completion rose from 46% to 71%** (94 of 204 vs 148 of 208; z = 5.2, p < .001).
- **The identity verification drop fell from 29 points to 11.**
- **The median time to finish fell from 18 min 40 s to 11 min 20 s.**
- After submitting, **82% of version B participants knew what would happen next**, against 31% for version A.
- The copy now reads at grade 6.2, down from 11.4.

## Reflection

A prototype test with scenario cards is not live traffic. Real verification vendors reject documents for reasons a prototype can't fake, and real students carry real stakes. The next step would be a pilot with a bank partner, measuring the same funnel on real applications. I'd also run a dedicated screen-reader test of the camera steps: guided capture is hard to make accessible, and I only covered it with a WCAG review. The lesson I'll keep: the biggest problem wasn't any one screen. It was the moment after the student pressed Submit.

## References

- *Customer identification program requirements for banks*, 31 C.F.R. § 1020.220 (2025). [govinfo.gov](https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf)
- Institute of International Education. (2025, November 17). *United States hosts 1.2 million international students at colleges and universities, totaling 6% of U.S. higher education* [Press release]. [iie.org](https://www.iie.org/news/open-doors-2025-press-release/)
- W3C. (2016, October 7). Reading level: Understanding SC 3.1.5. In *Understanding WCAG 2.0* (W3C Working Group Note). [w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007](https://www.w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007/meaning-supplements.html)
