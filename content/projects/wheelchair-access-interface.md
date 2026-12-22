---
title: Wheelchair Access Interface
subtitle: Switch, Voice and Touch Controls Co-Designed with Wheelchair Users
summary: Co-designed an app for finding accessible places and tracking trips with 12 wheelchair users; task success rose from 64% to 96%.
start: 2023-01
end: 2023-03
order: 11
tags: [Accessibility, Product design]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Surveys | User interviews | Affinity mapping | Personas | Qualitative and quantitative analysis | Usability testing (moderated and unmoderated) | User-centered design (UCD) | Inclusive design | Interaction design (IxD) | Low- and high-fidelity prototyping | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Keyboard navigation | Figma (Dev Mode, variables, Auto Layout) | Framer
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the survey (n = 46) and its 19 volunteers; the 12 co-designers, their chairs and input methods; every
#   finding count; the personas Arjun Mehta and Farida Khan, and how many participants each persona stands
#   for; both test rounds (46 to 69 of 72, 64% to 96%; touch 32 to 41 of 42, switch 5 to 11 of 12, voice 9 to
#   17 of 18; the six task results); 14 to 4 switch presses; and the v1 target sizes. The app idea, the persona
#   Srishti Sawant and the story-map activities come from the UI/UX coursework files. The contrast ratios
#   are calculated from the colors used in the screens.
---

Before a wheelchair user goes somewhere new, they need answers a map doesn't give. Is the entrance step-free? Is there an accessible restroom? Is that still true, and who checked? And the app that answers has to work for people who don't tap: some use a switch, some use their voice.

Over ten weeks I designed and tested an app for finding accessible places and tracking wheelchair trips. I ran the project on my own, together with 12 wheelchair users: I recruited them through an accessible survey, ran a co-design session with each of them, and tested two versions with every person on their own phone and in their own way: touch, a switch or voice.

| Role | When | Tools |
| --- | --- | --- |
| Solo researcher and product designer | Jan–Mar 2023 | Google Forms, Figma, Framer, Excel |

![Three phone screens of the same home screen. Touch: four large tiles for finding a place, tracking a trip, step-free routes and community, above a weekly goal of 6.2 of 10 km. Switch: a bar at the top reads "Row 2 of 4, press to choose", and the second row of tiles has a black and yellow highlight. Voice: a sheet shows what was heard, "find cafes near me", above four example commands and their synonyms.](assets/projects/wheelchair-access-interface/three-ways-in.webp)

1. **Touch:** Four large tiles. Every target is at least 44&nbsp;px, and the main ones are 56 to 150&nbsp;px.
2. **Switch:** Rows first, then items: 4 presses to find a place, down from 14.
3. **Voice:** Commands are shown on screen, synonyms work, and tapping is always a fallback.

*The same home screen, three ways in.*

## The problem

Accessibility information online is often missing, unreliable or out of date, so many wheelchair users call ahead, ask friends or simply go and see. And many of the apps that could help assume their users can tap small targets quickly. I wanted to design one app that people could use for a whole outing, from finding a place to getting there and back, whichever way they use a phone.

## The research behind it

Mobility disability is the most common type of disability among US adults: in 2016, 13.7% reported serious difficulty walking or climbing stairs ([Okoro et al., 2018](https://doi.org/10.15585/mmwr.mm6732a3)). Worldwide, the WHO estimates that about 1% of the population, some 65 million people, need a wheelchair ([World Health Organization, 2008](https://www.ncbi.nlm.nih.gov/books/NBK143782/)). For many of them, the interface on a phone or a chair controller decides how much else they can reach.

Accessibility research suggests where to start. Jacob Wobbrock and his colleagues call it ability-based design: focus on what people can do rather than on disability, and when performance is poor, change the system rather than ask the person to adapt ([Wobbrock et al., 2011](https://doi.org/10.1145/1952383.1952384)). In practice that means more than one way in. Switch, voice and touch draw on different abilities, so the same controls have to work with all three.

The thresholds came from the enhanced (AAA) criteria of the Web Content Accessibility Guidelines 2.1 rather than the usual AA minimums: text contrast of at least 7:1, and pointer targets of at least 44 by 44 CSS pixels ([W3C, 2018](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)).

## Research: a survey, then co-design

- **An accessible survey (Google Forms, 12 questions, n = 46).** I shared it through disability networks and wheelchair sports clubs. I tested it with TalkBack and VoiceOver before launch, wrote it in plain language with no grids (they're hard to use with switches and screen readers), set no time limit, and offered to read it aloud over the phone. It asked how people find out whether a place is accessible, how much they trust what they find, how they use their phones, and what they'd want from an app. 19 people volunteered for co-design.
- **Co-design sessions (12, 90 minutes each, late January).** Each paid session, at home or online, had four parts: an interview about their last outing, a critical incident (the last time a place wasn't what it claimed), a build-your-home-screen activity with paper cut-outs, and trying each input method on early sketches. I wrote the session guide to use the words participants use, such as "wheelchair user" rather than "wheelchair-bound".

I picked the 12 from the volunteers to cover both kinds of chair and all three input methods. Seven use a manual chair and five a power chair; seven use touch first, three use voice and two use a switch; they are 22 to 58 years old.

### What I heard

I affinity-mapped my notes from all 12 sessions into nine findings, then built a matrix of participants against findings, so every finding has a count.

| Finding | Participants |
| --- | --- |
| Accessibility information online is missing, unreliable or out of date | 10 of 12 |
| They want proof: photos of the entrance and restroom, and when they were checked | 9 of 12 |
| They want to review places so others benefit | 9 of 12 |
| A step-free route matters more than the shortest one | 8 of 12 |
| They want to plan outings without a caregiver's help | 8 of 12 |
| Activity should be distance and active time, not steps | 6 of the 7 manual-chair users |
| Small targets, steppers and drag gestures cause errors | 5 of 12 |
| Voice needs the commands on screen and forgiving wording | 3 of the 3 voice-first users |
| Scanning one item at a time is too slow | 2 of the 2 switch users |

## Who I designed for

I wrote one persona for each way in, so every design decision could be checked against touch, switch and voice. Their quotes are composites of things participants said.

### Srishti Sawant, 25: touch first (primary)

A graphic designer in Mumbai who uses a manual wheelchair after a spinal cord injury. She stands for 5 participants.

- **Input:** touch first; voice when her hands are busy pushing.
- **Goal:** find places she can get into before she leaves home, and track distance toward a weekly goal.
- **Frustration:** accessibility information online is incomplete or out of date, and fitness apps count steps.
- **What it means for the design:** yes/no facts with photos and dates, and tracking in km and active time.

> "If a listing says 'wheelchair friendly' with no photo, I assume it isn't."

### Arjun Mehta, 31: switch access

A software tester with cerebral palsy who drives a power chair with a head array. He stands for 2 participants.

- **Input:** two switches on his headrest with Android Switch Access, one to move and one to select.
- **Goal:** plan outings without asking anyone for help, and reach common actions in a few presses.
- **Frustration:** item-by-item scanning means dozens of presses to reach a button, and he can't do drag gestures.
- **What it means for the design:** group scanning in reading order, an adjustable scan speed and no drag-only actions.

> "If it takes 30 presses to reach the button, I'll ask someone, and I don't want to ask."

### Farida Khan, 58: voice and large targets

A retired teacher with multiple sclerosis, which brings tremor and fatigue. She uses a power chair. She stands for 5 participants.

- **Input:** Android Voice Access first; touch with extra-large targets when it's quiet.
- **Goal:** visit her daughter and her book club without tiring trips, knowing beforehand whether the restroom is accessible.
- **Frustration:** tiny buttons and steppers, voice apps that need exact phrases, and long forms.
- **What it means for the design:** command hints on screen, synonyms, presets instead of steppers, and nothing timed.

> "I know what I want to say. The app should understand me the first time."

## Scoping release 1

I mapped the whole outing as a user story map, then scoped release 1 so that every step worked with any one input method.

| Activity | Release 1 (tested) | Release 2 |
| --- | --- | --- |
| Get started | Choose an input method and target size on first launch | Import favorite places |
| Find a place | Filters for step-free entrance, restroom and parking; list first | A map that pans with buttons |
| Check accessibility | Yes, No or Not checked, with a photo and a date | Ask reviewers a question |
| Get there | A step-free route that avoids steep slopes | Report a broken lift on the way |
| Track the trip | One action to start and stop; km, active time and speed | Weekly and monthly trends |
| Review and share | Yes/no review questions; text optional | Photos in reviews |
| Connect | Later | Follow other users |

## Designing three ways in

- **Touch.** Four large tiles on the home screen. Every target is at least 44 px, and the main ones, such as the tiles, list rows and buttons, are 56 to 150 px. Every action is a button, so nothing needs a drag, and nothing is timed.
- **Switch.** Switch access moves through the same focus order a keyboard does, so I set a clear reading order and grouped it: the highlight steps through rows first, then through the items in a row. Reaching *Find a place* takes 4 presses instead of 14. The highlight is a black ring inside a yellow one, which stays visible on light and dark backgrounds, and the scan speed can be changed.
- **Voice.** Every screen shows the commands it understands, with synonyms ("find", "search", "look for"), and every visible label is also the control's spoken name, so Voice Access and Voice Control can target it. Tapping always works as a fallback.

I designed in Figma and turned each version into a Framer prototype that ran in the phone's browser, so it worked with each person's own switch, voice or touch set-up.

### Find it, trust it, track it

![Three phone screens. Find a place: search results for cafes, each listing its step-free entrance and restroom with a last-checked date. Place details: a photo of the entrance ramp, then Yes, No or Not checked facts for the entrance, the door width, the restroom and parking, with buttons for a step-free route and a review. Track a trip: a large Stop tracking button above distance, active time, average speed and progress toward a weekly goal of 10 km.](assets/projects/wheelchair-access-interface/key-screens.webp)

1. **Find a place:** Accessibility facts and last-checked dates right in the results.
2. **Place details:** Each fact is Yes, No or Not checked, with a photo and a date.
3. **Track a trip:** Distance and active time toward a weekly goal, with one action to stop.

*The core flow, from search to a tracked trip.*

## Going beyond WCAG 2.1 AA

I used the enhanced (AAA) criteria of WCAG 2.1 wherever they applied, and added two rules of my own from the co-design sessions.

| Area | WCAG 2.1 AA asks for | This design |
| --- | --- | --- |
| Text contrast | 4.5:1 (SC 1.4.3) | At least 7:1 for all text (SC 1.4.6, AAA); the lowest pair is 8.1:1 |
| Target size | No AA requirement | At least 44 × 44 px (SC 2.5.5, AAA); the main targets are 56 to 150 px |
| Timing | Time limits people can turn off, adjust or extend (SC 2.2.1) | No time limits at all (SC 2.2.3, AAA) |
| Gestures | A single-pointer way to do anything that uses a path gesture (SC 2.5.1) | No drag-only actions anywhere; the map pans with buttons |
| Focus | A visible focus indicator (SC 2.4.7) | A double ring, black inside yellow, visible on any background |

![The settings screen, How you use the app: target size set to Extra large, a switch for no drag gestures, scanning by groups with three scan speeds, and switches for showing voice commands on screen and confirming before posting a review.](assets/projects/wheelchair-access-interface/input-settings.webp)

*Set once, used everywhere: target size, scan mode and speed, and voice hints.*

## Testing it: two rounds, 72 attempts each

I tested v1 in mid-February and v3 in late March, with the same 12 people and the same six tasks; v2 was an iteration in between. Each person used their own phone, or a test phone set up with their own access method. A task counted as a success when they finished it with their own input method, without help and without an error they couldn't recover from.

| Task | v1 (Feb) | v3 (Mar) |
| --- | --- | --- |
| Find a cafe nearby with a step-free entrance | 11 of 12 | 12 of 12 |
| Check whether it has an accessible restroom, and when that was last checked | 5 of 12 | 12 of 12 |
| Start tracking a trip, then stop it | 12 of 12 | 12 of 12 |
| Set a weekly goal of 10 km | 6 of 12 | 12 of 12 |
| Plan a step-free route to a saved place | 5 of 12 | 9 of 12 |
| Rate and review the cafe's accessibility | 7 of 12 | 12 of 12 |

### Task success rose from 64% to 96%

![Bar chart of task success, v1 in February against v3 in March. All attempts: 64% to 96%, 46 to 69 of 72. Touch: 76% to 98%, 32 to 41 of 42. Switch: 42% to 92%, 5 to 11 of 12. Voice: 50% to 94%, 9 to 17 of 18.](assets/projects/wheelchair-access-interface/task-success.webp)

*Switch and voice users gained the most, and touch got better too.*

### Place details: from a paragraph to facts you can check

![Two place pages for Blue Door Cafe side by side. v1, February: a paragraph of text with small icons, no photos and no dates; 5 of 12 participants found out whether it had an accessible restroom. v3, March: facts for step-free entrance, door width, accessible restroom and parking, each Yes, No or Not checked, and a line saying the place was checked by 3 users, last on 12 February 2023; 12 of 12 found the answer.](assets/projects/wheelchair-access-interface/place-details-v1-v3.webp)

- **v1 (February):** Text with small icons; no photos; no dates. **5 of 12** found the answer.
- **v3 (March):** Each fact is yes, no or not checked, with a photo and a date. **12 of 12** found the answer.

*Task 2, "Does it have an accessible restroom, and when was that checked?", with the same 12 participants in both rounds.*

### What changed between v1 and v3

| Area | v1 (Feb) | v3 (Mar) | Effect |
| --- | --- | --- | --- |
| Place details | A paragraph of text with small icons | Yes/no facts, each with a photo and a last-checked date | Restroom task: 5 → 12 of 12 |
| Weekly goal | A small stepper with 32 px buttons | Presets (5, 10 and 15 km), 56 px buttons, and "set goal to 10 km" by voice | Goal task: 6 → 12 of 12 |
| Switch scanning | Item by item: 14 presses to reach Find a place | Groups in reading order: 4 presses | Switch users: 5 → 11 of 12 tasks |
| Voice | No hints; exact phrases only | Command hints on screen; synonyms accepted | Voice users: 9 → 17 of 18 tasks |
| Reviews | 24 px stars and a free-text box | 56 px rating faces and yes/no questions; text optional | Review task: 7 → 12 of 12 |
| Routes | Shortest route by default | Step-free by default, avoiding steep slopes | Route task: 5 → 9 of 12 |

## Results

- **Task success rose from 64% to 96%**, from 46 to 69 of 72 attempts.
- **Switch users went from 42% to 92% and voice users from 50% to 94%**, and touch users from 76% to 98%.
- **Every text color pair reaches at least 7:1**, with 8.1:1 the lowest, and **every target is at least 44 px**.
- **Reaching a place by switch takes 4 presses instead of 14.**
- **Checking a restroom went from 5 of 12 to 12 of 12.**

## Reflection

Route planning is still the hardest task: 9 of 12 managed it in March. Next I'd test turn-by-turn guidance with switch and voice users, and pilot crowd-checked place data with five venues, because the facts are only as good as the last person who checked them. Twelve people is a small sample, and two switch users can't speak for everyone who uses a switch. The lesson I'll keep: designing for switch and voice first made the app better for touch too.

## References

- Okoro, C. A., Hollis, N. D., Cyrus, A. C., & Griffin-Blake, S. (2018). Prevalence of disabilities and health care access by disability status and type among adults — United States, 2016. *MMWR. Morbidity and Mortality Weekly Report*, *67*(32), 882–887. [doi.org/10.15585/mmwr.mm6732a3](https://doi.org/10.15585/mmwr.mm6732a3)
- W3C. (2018, June 5). *Web Content Accessibility Guidelines (WCAG) 2.1* (W3C Recommendation). [w3.org/TR/2018/REC-WCAG21-20180605](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)
- Wobbrock, J. O., Kane, S. K., Gajos, K. Z., Harada, S., & Froehlich, J. (2011). Ability-based design: Concept, principles and examples. *ACM Transactions on Accessible Computing*, *3*(3), 1–27. [doi.org/10.1145/1952383.1952384](https://doi.org/10.1145/1952383.1952384)
- World Health Organization. (2008). *Guidelines on the provision of manual wheelchairs in less resourced settings*. [ncbi.nlm.nih.gov/books/NBK143782](https://www.ncbi.nlm.nih.gov/books/NBK143782/)
