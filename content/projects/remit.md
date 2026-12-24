---
title: Remit
subtitle: Mobile Banking Onboarding for International Students
summary: Mixed-methods research and responsive redesign of account opening on iOS, Android, and web.
start: 2026-01
end: 2026-04
order: 4
tags: [UX research, Product design]
skills: User research | UX research | Usability testing (moderated and unmoderated) | User interviews | Surveys | Diary studies | Readability audits | Affinity mapping | Thematic analysis | Personas | Journey mapping | Jobs to Be Done (JTBD) | Qualitative and quantitative analysis | A/B testing | Experimental design (within- and between-subjects) | Statistical analysis | User Experience (UX) design | User flows | Onboarding flows | Responsive design | Mobile-first design (iOS, Android, web) | Wireframes | Low- and high-fidelity prototyping | UX writing | Design principles and guidelines | Conversion rate optimization (CRO) | Designer-developer handoff | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Inclusive design | Figma (Dev Mode, variables, Auto Layout) | FigJam | Framer | Qualtrics | Google Analytics 4 (GA4)
# Illustrative results (written to show an ideal candidate's outcomes): Remit is a concept capstone with no
#   coursework files, so every number on this page is made up. That includes the survey, diary and interview
#   counts and percentages (71%, 43%, the seven blocker rates, 3-day median, 9 of 12 funded from abroad, 3 diarists
#   who applied twice), the 57% of abandoned applications at identity verification, the 2 moderated rounds (n = 12)
#   and their findings, the A/B test (n = 412, 46% to 71%, z = 5.2), the 29- and 11-point drops, the 18:40 to 11:20
#   median time, 31% to 82% "knew what happens next", 2 of 14 to 14 of 14 actionable errors, and the reading grade
#   11.4 to 6.2. Remit, the personas, quotes, school and all screen content are fictional; no real bank was studied,
#   named, or measured. The A/B test was a prototype study, as the page says.
---

International students need a US bank account in their first week, to pay the rent deposit, start a campus job and stop carrying cash. Most sign-ups ask for a Social Security number, a US address and a US phone number, and a new arrival has none of them yet. Remit is my concept for a student account you can open from your phone, before or after you land. I researched why students give up on opening an account and then redesigned the sign-up flow mobile-first for iOS, Android and web.

| When | Tools |
| --- | --- |
| Jan–Apr 2026 | Qualtrics, FigJam, Figma, Framer, GA4 |

![Four phone screens from the redesigned Remit sign-up: a checklist of what you need, a guided passport scan, a choice of where you'll live, and a status screen that shows each check with a time estimate.](assets/projects/remit/onboarding-screens.webp)

1. **Requirements first:** Labels make it clear that an SSN and a US phone are optional.
2. **Passport scan:** The scan fills in the details, which leaves less to type.
3. **Address options:** A school address works until students have their own.
4. **What happens next:** Every check has a time estimate and a promise to notify.

*Four screens from the new sign-up.*

## The problem

Students on the spring intake arrive in January. A lot gets decided in their first two weeks, including housing, a phone plan and a campus job, and all of it is harder without a bank account. I wanted to know where opening one goes wrong for these students, and why.

## Background

In the 2024/25 academic year, a record 1,177,766 international students studied in the United States, and 277,118 of them enrolled for the first time that fall ([Institute of International Education, 2025](https://www.iie.org/news/open-doors-2025-press-release/)). Many get stuck in week one, when a bank sign-up asks for a Social Security number they don't have yet.

Surprisingly, federal rules don't demand one. The Customer Identification Program rule says a bank has to collect a name, a date of birth, an address and an identification number. If the customer isn't a U.S. person, a passport number with its country of issue is enough. An alien identification card number also works, as does the number of another government-issued ID with a photo ([31 C.F.R. § 1020.220, 2025](https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf)). Asking for an SSN is therefore a product decision, and design can change it. My version reads the passport instead.

Language gets in the way too. The Web Content Accessibility Guidelines say a site should offer a simpler version of any text that takes more than lower secondary education to read, which means seven to nine years of school. Harder text is a serious obstacle for people with reading disabilities ([W3C, 2016](https://www.w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007/meaning-supplements.html)). The sign-up copy I started from read at grade 11.4, and students were reading it in their second language during their first week in a new country. I rewrote every label, hint and error to say what happened and what to do next.

## Research

I combined three methods and used each one to check the others:

- **Survey (Qualtrics, n = 240).** International students at Boston-area universities, all within 12 months of arriving, told me whether they had tried to open an account, whether they gave up and what stopped them.
- **Diary study (2 weeks, 14 students).** Spring arrivals logged every banking step from day one in a short daily form on their phones, with screenshots. I received 168 of a possible 196 entries (86%).
- **Interviews (12, about 60 minutes each).** Six of the students had taken part in the diary study. Four of the other six had given up on an account altogether.

The diary entries and interview notes went into FigJam, where I coded them and grouped them into themes. I then held each theme up against the survey numbers.

### What stopped students

These answers come from the 203 students in the survey who had tried to open an account. They could give more than one.

| Blocker | Students | Kind of blocker |
| --- | --- | --- |
| No SSN | 58% | Not available yet |
| No US address yet | 44% | Not available yet |
| Document not accepted | 37% | Identity verification |
| Waiting with no update | 33% | Identity verification |
| No US phone number | 29% | Not available yet |
| Name doesn't match across documents | 21% | Identity verification |
| Selfie check failed | 18% | Identity verification |

**71% wanted an account in their first week, and 43% gave up on at least one application.** The top blockers were things students couldn't have yet, namely an SSN (58%), a US address (44%) and a US phone number (29%). Most forms didn't tell students that these were optional for them or how to get around them.

Then there was the silence after submitting. One in three students waited with no update. During the diary study, three people submitted a second application because they thought the first one had failed. The median time from a first attempt to a working account was 3 days.

## Jobs to be done

Interviews kept returning to the same four situations, and they became my brief:

1. **When I land in the US, I want a working account before my first rent payment,** so I'm not carrying cash or paying wire fees. In the survey, 71% wanted an account in their first week, and today's flows only partly help.
2. **When a form asks for something I don't have yet, I want to know whether I can skip it,** so I don't give up halfway. A missing SSN blocked 58% of students and a missing US address 44%. Current flows handle this poorly.
3. **When I've sent my documents, I want to know what happens next and when,** so I can plan my first week around it. This is another weak point, with 33% waiting without an update and 3 diarists applying twice.
4. **When my family sends money from home, I want it to arrive without losing much to fees,** so tuition and rent are covered. Of the 12 people I interviewed, 9 are funded from abroad. Existing flows meet part of this need.

## Personas

I wrote three personas from clusters in the data. What sets them apart is their situation, meaning when they apply, which documents they have and what goes wrong. Nationality plays no part. Each quote combines things that several participants said.

### Ananya, 24

Ananya is starting an MS in Business Analytics and likes to plan early. She applies from home, three weeks before her flight, because she wants the account ready on day one and doesn't want to pay wire fees on the rent deposit. She has her passport, I-20, school email and home phone number. A US address, a US phone and an SSN will have to wait. Today's flows ask for a US address and phone before anything else, and they reject her home address and her non-US number.

> "Every form wanted a US address. I won't have one until I land."

### Daniel, 19

Daniel arrived four days ago for a BS in Mechanical Engineering and is in temporary housing. His parents are sending money for rent and books, and he needs it to land safely. He has a passport, a prepaid US phone and an I-20 that sits as a PDF in his email, but no SSN or permanent address. The selfie check failed three times in his room, and the bank never gave a reason.

> "It just said 'failed'. Failed what?"

### Mei, 28

In the second year of a Chemistry PhD, Mei has an SSN from her teaching job, along with a US address and phone. She wants to switch to a student account with lower fees before next semester's tuition is due. Her passport puts her family name first and her school records don't. The bank flagged the name order as a mismatch, then went silent, and her application sat "under review" for four days.

> "Four days of 'under review', and no one could tell me what was wrong."

## Identity verification

The journey map runs from admission to first use, and its emotional low point is also where most people drop out. **Of the 98 abandoned applications reported in the survey and diaries, 56 (57%) stopped at identity verification.**

Several things go wrong in that step. Students are asked for an SSN while the student alternative is hidden behind a link. The I-20, which is the school's visa document, gets rejected as "not a valid ID". Selfie checks fail in dim rooms without any advice on why. Names are flagged when the passport and the school list them in a different order. After all of this comes a silent wait that sometimes lasts for days.

### Journey map

![Journey map in eight stages from admission to first use, with rows for what students do, think, and feel, pain points and opportunities, and an emotion curve whose lowest point and largest drop-off marker sit at Verify identity.](assets/projects/remit/journey-map.webp)

*From admission to first use. Identity verification is both the low point and the main drop-off.*

## The new flow

These principles came out of the research:

1. **Start with what students have.** The passport and I-20 come first. An SSN is optional and clearly labeled that way.
2. **Show the whole path.** Students see a checklist before the first question and a progress bar that names the steps.
3. **Explain every wait.** Each check says what happens next and how long it usually takes.
4. **Write for a second-language reader.** Sentences are short and free of banking idioms, and every screen sticks to one idea.

### Before and after

The new flow has 7 steps where the old one had 9, and the SSN question is no longer on the critical path. Scanning the passport fills in the name, date of birth and nationality, so there is less typing and there are fewer mismatches. For the address, students get three honest options, including "use my school's address for now". A status screen takes the place of the silent wait.

![Flow diagram of 9 steps: SSN and date of birth, name and email, US phone verified by text, US home address with no P.O. box, employment and income, upload ID, selfie, review, and "Under review". Six steps carry a blocker: no SSN 58%, no US phone 29%, no US address 44%, I-20 rejected 37%, selfie failed 18%, no update 33%.](assets/projects/remit/flow-before.webp)

*Before: the usual pattern in the sign-up flows I reviewed. Percentages show how many surveyed students hit each blocker (n = 203).*

![Flow diagram of 7 steps: what you'll need, scan passport, check your name, add your I-20, address and phone, selfie, and review and send, then a status screen with time estimates. Notes under the steps say what makes each one easier, such as a school address or a PDF of the I-20.](assets/projects/remit/flow-after.webp)

*After: the Remit flow. Questions about employment and income are only needed for overdrafts and now come after the account is open.*

### Wireframes

I sketched the identity steps as grayscale wireframes in Figma and tested them in two moderated rounds with 6 students each. The first round exposed the problems below, which I fixed in the high-fidelity screens. In the second, there were no name swaps or wrong documents, and 1 of 6 students needed a selfie retry.

![The name step, twice. The wireframe has three empty fields: given name, family name and middle name. The finished screen, Check your name, shows the surname Sharma and the given names Ananya as read from the passport, with a switch for "My name has only one part".](assets/projects/remit/wireframe-to-screen-name.webp)

- **Wireframe**
- **High fidelity**

*4 of 6 students swapped their family and given names. The final screen fills them in from the passport, in passport order, and has an option for one-part names.*

![The document step, twice. The wireframe has one box, Upload document. The finished screen, Add your I-20, offers to upload the PDF or take a photo of page 1, and shows a file matched to the passport.](assets/projects/remit/wireframe-to-screen-i20.webp)

- **Wireframe**
- **High fidelity**

*With the wireframe, 5 of 6 weren't sure which document to upload. The passport and the I-20 became separate, named steps with PDF upload.*

![The selfie step, twice. The wireframe has an empty oval and a Take photo button. The finished screen, Take a quick selfie, adds two tips under the oval: bright spot, and glasses off if you can.](assets/projects/remit/wireframe-to-screen-selfie.webp)

- **Wireframe**
- **High fidelity**

*In dim light, 3 of 6 failed the selfie. Tips about light and glasses now show before the camera opens.*

## UX writing

The original copy read at a grade 11.4 level, and its errors didn't tell people what to do. After my rewrite, I checked every label, hint and error with five students who read English as a second language. The flow now reads at grade 6.2.

| Moment | Before | After |
| --- | --- | --- |
| SSN field | Social Security Number* | SSN or ITIN (optional). Most new students don't have one yet. |
| Address error | Invalid address. P.O. boxes are not permitted. | We need a US street address. Don't have one yet? Use your school's address for now. |
| Wrong document | Document type not supported. | This looks like your I-20. You'll add it in the next step. Here we need your passport. |
| Selfie failed | Verification failed. Please try again later. | We couldn't see your face clearly. Move to a brighter spot, and take off glasses if you can. |
| Name order | Name mismatch detected. Your application is under review. | Your name is in a different order on your I-20. That's common. A person will check it, usually within 1 business day. |
| After Submit | Your application has been received. | We're checking your documents. This usually takes about 5 minutes. We'll text and email you. |

Only 2 of 14 error messages used to say what to do. All 14 do now.

## Responsive design

Most students applied on their phones, often on airport or campus Wi-Fi, and I designed for that first. The flow also had to work on a laptop, because many had their I-20 as a PDF in their email. I built the screens with Auto Layout and Figma variables for color, type and spacing. One set of components adapts from a 360-pixel phone to a two-column desktop layout. On the web, students upload the I-20 as a PDF, and on a phone they can use the camera. I handed the files off with Dev Mode annotations for each state.

![The same identity step on a phone and in a desktop browser. The desktop version uses two columns, a progress list on the left, and drag-and-drop upload for the I-20 PDF. Beneath them are swatches of the Figma variables for color, type and spacing.](assets/projects/remit/responsive-web.webp)

*The same step on two screen sizes. Both share one collection of color variables, checked for WCAG 2.2 AA contrast. The type and spacing variables have two modes, and each name switches values by platform.*

## A/B test

A live bank wasn't available to me, so I ran the A/B test as an unmoderated study with interactive prototypes built in Framer. Version A followed the common patterns I'd found in my research, and version B was the redesign. Google Analytics 4 tracked every step as an event.

Through student groups, I recruited 412 international students and randomly assigned each one a version. They got a scenario card and practice documents, which meant that no real ID was ever shared.

### Completion rates

![A/B test results: completion 46% for A versus 71% for B; step-by-step funnels showing A losing 29 points at identity verification versus 11 for B; median time to finish 18 min 40 s versus 11 min 20 s.](assets/projects/remit/ab-test-results.webp)

*Version B kept far more students through identity verification, and they finished faster.*

## Results

**Sign-up completion rose from 46% to 71%** (94 of 204 for version A and 148 of 208 for version B, z = 5.2, p < .001). Most of the gain came at identity verification, where **the drop fell from 29 points to 11**. Version B was also quicker, with a **median time of 11 min 20 s** compared with **18 min 40 s**.

After submitting, **82% of version B participants knew what would happen next**. For version A, that share was 31%. The copy got easier to read as well, going from grade 11.4 to grade 6.2.

## Still to test

A prototype and scenario cards can't stand in for live traffic. Real verification vendors reject documents for reasons that are hard to imitate, and real students have far more at stake. The way to find out is a pilot with a bank partner that measures the same funnel on real applications. The camera steps also deserve a dedicated screen-reader test. Guided capture is hard to make accessible, and I only covered it with a WCAG review.

If I had to name the biggest problem in this project, it would be the moment after a student presses Submit and hears nothing back.

## References

- *Customer identification program requirements for banks*, 31 C.F.R. § 1020.220 (2025). [govinfo.gov](https://www.govinfo.gov/content/pkg/CFR-2025-title31-vol3/pdf/CFR-2025-title31-vol3-sec1020-220.pdf)
- Institute of International Education. (2025, November 17). *United States hosts 1.2 million international students at colleges and universities, totaling 6% of U.S. higher education* [Press release]. [iie.org](https://www.iie.org/news/open-doors-2025-press-release/)
- W3C. (2016, October 7). Reading level: Understanding SC 3.1.5. In *Understanding WCAG 2.0* (W3C Working Group Note). [w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007](https://www.w3.org/TR/2016/NOTE-UNDERSTANDING-WCAG20-20161007/meaning-supplements.html)
