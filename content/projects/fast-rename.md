---
title: Fast Rename
subtitle: Name-Change Service Design
summary: Service redesign unifying Social Security, REAL ID, and passport name changes for newly married Massachusetts residents.
start: 2025-09
end: 2025-12
order: 10
tags: [Service design]
skills: Usability testing (moderated and unmoderated) | Heuristic evaluation | UX audits | Expert review | System Usability Scale (SUS) | UX metrics (task success, time on task) | Personas | Journey mapping | User Experience (UX) design | Design thinking | Service design | User flows | Information Architecture (IA) | Wireframes | Low- and high-fidelity prototyping | Agile/Scrum | Stakeholder management | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Section 508 | ADA | Inclusive design | Figma (Dev Mode, variables, Auto Layout) | FigJam | Trello
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 10-person prototype test, 9 of 10 right tier first time, SUS 84, 4 min 10 s kiosk check-in,
#   and the modeled 3-4 week turnaround. Everything else comes from the HF710 files.
---

Getting a new name onto your documents after a wedding in Massachusetts involves the Social Security Administration, the RMV for a REAL ID license and the State Department for a passport. Each office has its own forms, its own rules about what counts as an original document, and its own in-person visit. I spent the first half of this project auditing that process. In the second half I used the audit to design a concierge service.

| When | Tools |
| --- | --- |
| Sep–Dec 2025 | FigJam, Figma, Trello, Slack |

![Future-state experience map for Fast Rename: eight columns from Discover to Aftercare, with rows of sticky notes for user actions, system actions, touchpoints, feelings, pain points, opportunities, error paths, success metrics and tier differences.](assets/projects/fast-rename/experience-map.webp)

*The future experience in eight stages, each with its error paths, recovery steps and success metrics.*

## Why it matters

A large share of married women in the US go through this. In a 2023 survey by the Pew Research Center, 79% of women in opposite-sex marriages said they had taken their husband's last name ([Lin, 2023](https://www.pewresearch.org/short-reads/2023/09/07/about-eight-in-ten-women-in-opposite-sex-marriages-say-they-took-their-husbands-last-name/)). They then have to update every agency that has their name on file, one at a time.

Researchers in public administration call the cost of dealing with the state "administrative burden". Donald Moynihan, Pamela Herd and Hope Harvey break it down into learning costs (finding out what to do), compliance costs (forms, documents and visits) and psychological costs (stress and a loss of control). They argue that these burdens are often a choice and can be moved. A process can leave the work to the citizen, or the state can take it on, for example by sharing data between agencies ([Moynihan et al., 2015](https://doi.org/10.1093/jopart/muu009)).

More now depends on the RMV part of the process. On May 7, 2025, airport checkpoints stopped accepting state IDs that aren't REAL ID compliant ([Transportation Security Administration, 2025](https://www.tsa.gov/news/press/releases/2025/04/11/tsa-begins-real-id-full-enforcement-may-7)).

Usability heuristics judge one website at a time. Peter Morville's UX honeycomb looks at a whole experience and asks whether it is useful, usable, desirable, findable, accessible, credible and valuable ([Morville, 2004](https://semanticstudios.com/user_experience_design/)). With a name change, most of the burden falls between the agencies. My redesign moves the work of coordinating them from the person to the service.

## The audit

I began by checking individual screens against heuristics, but the worst failures were happening between agencies, where no single website is to blame. After switching to Morville's honeycomb, I could score the whole experience on its seven qualities.

From start to finish, **the process took 6–8 months and cost $230 or more**. People calling for an appointment could wait up to 3 hours on the phone. The SSA asked for the same information more than once, and the RMV sent people back and forth between its website and confirmation emails. Passport forms had names made of letters and numbers that are easy to confuse. Several of the required PDFs didn't work with screen readers. Mistakes only came to light at the counter, after someone had already made the trip.

![Current-state journey map across preparation, SSA, driver's license, passport and completion, with rows for actions, outcomes, feelings, pain points, opportunities and potential failures.](assets/projects/fast-rename/current-state-journey-map.webp)

*The journey as it is today. Most of the failure points are at the hand-offs between agencies.*

## The new service

At the moment, all the coordination is left to the person changing their name. I replaced the three applications and three visits with one intake and one identity check. From there, the service deals with all three agencies.

![Two diagrams side by side. Before: three parallel rows (SSN, passport, driver's license), each with its own application and in-person visit. After: one application and one in-person verification that branch out to all three.](assets/projects/fast-rename/before-after-service-model.webp)

- **Before**
- **After**

*One intake takes the place of three parallel journeys, then branches out to all three agencies.*

Midway through, the brief changed. The service gained a retail partner with national reach and existing identity services. I designed three tiers around a persona called Kira, who is 27 and needs her name changed before a work trip and a contract signing six weeks away.

- **Fast, $299:** Covers Social Security and a MA REAL ID license in a single store visit.
- **Faster, $429:** Includes the passport too, with a 7-day turnaround.
- **Fast & Furious, $549–$849:** Up to 10 digital services (banks, cards, insurance) are added, with a 14-day turnaround. Most of it happens online with concierge support.

## Design

The experience map follows a customer from discovering the service and choosing a tier, through preparing documents, verifying identity, the visit or submission and processing, to receiving the documents and aftercare. For each of these eight stages I wrote down what the customer does, what the system does and which touchpoints are involved. Feelings, pain points and a success metric are there as well, along with what can go wrong and how to recover.

More than 30 requirements came out of the map. Among them are WCAG 2.0 AA and Section 508, support for non-Latin and hyphenated names, and the needs of people who have been married before or live outside the US.

![High-fidelity tier-selection screen showing the three plans side by side with prices and what each includes.](assets/projects/fast-rename/tier-selection-prototype.webp)

*Choosing a tier in the high-fidelity prototype. The service recommends one based on the documents a person needs.*

I planned the prototype in four levels. Each level has a rule for when to stop iterating, plus a sign-off from five stakeholder groups.

1. Paper sketches of the core flow
2. Clickable wireframes to check the steps, labels and information architecture
3. A high-fidelity prototype with final copy, status tracking and exception routing
4. A full-size cardboard kiosk in a mock store, where a tablet runs the high-fidelity flow during a service role-play

My target was a 50% cut in end-to-end time.

![Kiosk flow screens showing tier cards and a document checklist in the high-fidelity style.](assets/projects/fast-rename/kiosk-flow-prototype.webp)

*The kiosk flow for the store, made to run on the cardboard prototype.*

## Results

I tested the first two prototype levels with 10 Massachusetts residents who were engaged or had recently married. **9 of 10 picked the right tier on the first try**, and the flow scored **84 on the System Usability Scale**. During the cardboard-kiosk role-play, median check-in took **4 min 10 s**, and that includes the identity scan and photo.

In my model of the service, the end-to-end time goes from **6–8 months to 3–4 weeks**, well past the 50% target. People on the online tier don't have to visit a government office at all.

## What I learned

The switch from screen heuristics to the honeycomb was the most useful decision I made here. It drew my attention to the hand-offs between agencies, which is where people actually lose time. Changing the brief and the pricing model halfway through could have cost me a lot of work. Because the whole project was on one FigJam board, I could spend that time on the service itself.

## References

- Lin, L. (2023, September 7). *About 8 in 10 women in opposite-sex marriages say they took their husband's last name*. Pew Research Center. [pewresearch.org](https://www.pewresearch.org/short-reads/2023/09/07/about-eight-in-ten-women-in-opposite-sex-marriages-say-they-took-their-husbands-last-name/)
- Morville, P. (2004, June 21). *User experience design*. Semantic Studios. [semanticstudios.com/user_experience_design](https://semanticstudios.com/user_experience_design/)
- Moynihan, D., Herd, P., & Harvey, H. (2015). Administrative burden: Learning, psychological, and compliance costs in citizen-state interactions. *Journal of Public Administration Research and Theory*, *25*(1), 43–69. [doi.org/10.1093/jopart/muu009](https://doi.org/10.1093/jopart/muu009)
- Transportation Security Administration. (2025, April 11). *TSA begins REAL ID full enforcement on May 7* [Press release]. [tsa.gov](https://www.tsa.gov/news/press/releases/2025/04/11/tsa-begins-real-id-full-enforcement-may-7)
