---
title: Wheelchair Access Interface
subtitle: Accessible Places App for Wheelchair Users
summary: Co-designed an app for finding accessible places and tracking trips with 12 wheelchair users; task success rose from 64% to 96%.
start: 2023-01
end: 2023-03
order: 11
tags: [Accessibility, Product design, UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Usability testing (moderated and unmoderated) | User interviews | Surveys | Co-design (participatory design) | UX metrics (task success, time on task) | Affinity mapping | Personas | Qualitative and quantitative analysis | User Experience (UX) design | User-centered design (UCD) | Interaction design (IxD) | Mobile-first design (iOS, Android, web) | Low- and high-fidelity prototyping | User story mapping | Roadmap and backlog prioritization | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Screen readers (VoiceOver, NVDA, JAWS) | Keyboard navigation | Assistive technology (switch, voice control) | Inclusive design | Figma (Dev Mode, variables, Auto Layout) | Framer | Google Forms
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the survey (n = 46) and its 19 volunteers; the 12 co-designers, their chairs and input methods; every
#   finding count; the personas Arjun Mehta and Farida Khan, and how many participants each persona stands
#   for; both test rounds (46 to 69 of 72, 64% to 96%; touch 32 to 41 of 42, switch 5 to 11 of 12, voice 9 to
#   17 of 18; the six task results); 14 to 4 switch presses; and the v1 target sizes. The app idea, the persona
#   Srishti Sawant and the story-map activities come from the UI/UX coursework files. The contrast ratios
#   are calculated from the colors used in the screens.
---

Is the entrance step-free? Is there an accessible restroom, and when did someone last check? A map doesn't answer the questions a wheelchair user has before going somewhere new. An app that does also has to work for people who use a switch or their voice and never tap the screen.

I spent ten weeks designing and testing an app for finding accessible places and tracking wheelchair trips, and 12 wheelchair users took part from beginning to end. I recruited them through an accessible survey and ran a co-design session with each one. Every person then tested two versions on their own phone, using touch, a switch or voice.

| When | Tools |
| --- | --- |
| Jan–Mar 2023 | Google Forms, Figma, Framer, Excel |

![Three phone screens of the same home screen. Touch: four large tiles for finding a place, tracking a trip, step-free routes and community, above a weekly goal of 6.2 of 10 km. Switch: a bar at the top reads "Row 2 of 4, press to choose", and the second row of tiles has a black and yellow highlight. Voice: a sheet shows what was heard, "find cafes near me", above four example commands and their synonyms.](assets/projects/wheelchair-access-interface/three-ways-in.webp)

1. **Touch:** The screen has four large tiles. Targets are at least 44&nbsp;px, and the main ones measure 56 to 150&nbsp;px.
2. **Switch:** Scanning goes through rows and then items. Finding a place takes 4 presses, down from 14.
3. **Voice:** The commands are on the screen, and synonyms work too. Tapping is always a fallback.

*The same home screen with touch, a switch and voice.*

## The problem

Accessibility information online is often missing, unreliable or out of date. Many wheelchair users call ahead, ask friends or simply go and see. The apps that could help them often assume that people can tap small targets quickly. I wanted to design one app for a whole outing, from finding a place to getting there and back, that people can use in whichever way they use a phone.

## Background

Mobility disability is the most common type of disability among US adults, and 13.7% of them reported serious difficulty walking or climbing stairs in 2016 ([Okoro et al., 2018](https://doi.org/10.15585/mmwr.mm6732a3)). Around the world, some 65 million people need a wheelchair, or about 1% of the population by the WHO's estimate ([World Health Organization, 2008](https://www.ncbi.nlm.nih.gov/books/NBK143782/)). For many of them, how much else they can reach depends on the interface of a phone or a chair controller.

I took my starting point from Jacob Wobbrock and his colleagues, who write about ability-based design. They focus on what people can do, and when performance is poor they expect the system to change before the person has to ([Wobbrock et al., 2011](https://doi.org/10.1145/1952383.1952384)). Switch, voice and touch draw on different abilities. The same controls therefore have to work with all three.

For contrast and target size, I went past the usual AA minimums to the enhanced (AAA) criteria of the Web Content Accessibility Guidelines 2.1. They ask for text contrast of at least 7:1 and pointer targets of at least 44 by 44 CSS pixels ([W3C, 2018](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)).

## Research

My first step was a survey of 12 questions in Google Forms, shared through disability networks and wheelchair sports clubs. It had to be accessible itself. I tested it with TalkBack and VoiceOver before launch, wrote it in plain language and avoided grids, which are hard to use with switches and screen readers. There was no time limit, and I offered to read it aloud over the phone. I asked how people find out whether a place is accessible, how much they trust what they find, how they use their phones, and what they'd want from an app. I received 46 responses, and 19 people volunteered for co-design.

From those volunteers I picked 12, aged 22 to 58, to cover both kinds of chair and all three input methods. Seven use a manual chair and five a power chair. Touch comes first for seven of them, voice for three and a switch for two.

The co-design sessions took place in late January, at home or online. They were paid and lasted 90 minutes each. A session began with an interview about the person's last outing and a critical incident, meaning the last time a place wasn't what it claimed. Next, participants built their own home screen from paper cut-outs and tried each input method on early sketches. I wrote the session guide in the words participants use, for example "wheelchair user" and never "wheelchair-bound".

### Findings

Affinity mapping my notes from all 12 sessions gave me nine findings. I then built a matrix of participants against findings to get a count for each.

| Finding | Participants |
| --- | --- |
| Accessibility information online is missing, unreliable or out of date | 10 of 12 |
| People want proof, such as photos of the entrance and restroom and the date they were checked | 9 of 12 |
| They want to review places so others benefit | 9 of 12 |
| A step-free route matters more than the shortest one | 8 of 12 |
| They want to plan outings without a caregiver's help | 8 of 12 |
| Activity should be measured in distance and active time, since steps don't apply | 6 of the 7 manual-chair users |
| Small targets, steppers and drag gestures cause errors | 5 of 12 |
| Voice needs the commands on screen and forgiving wording | 3 of the 3 voice-first users |
| Scanning one item at a time is too slow | 2 of the 2 switch users |

## Personas

There is one persona for each input method, which let me check every design decision against touch, switch and voice. I put the quotes together from things participants said.

### Srishti Sawant, 25

The primary persona is a graphic designer in Mumbai who uses a manual wheelchair after a spinal cord injury. She represents 5 participants.

- **Input:** touch first, and voice when her hands are busy pushing
- **Goal:** find places she can get into before she leaves home, and track distance toward a weekly goal
- **Obstacle:** accessibility information online is incomplete or out of date, and fitness apps count steps
- **In the design:** yes/no facts with photos and dates, and tracking in km and active time

> "If a listing says 'wheelchair friendly' with no photo, I assume it isn't."

### Arjun Mehta, 31

Arjun is a software tester with cerebral palsy who drives a power chair with a head array. He represents 2 participants.

- **Input:** Android Switch Access with two switches on his headrest, one to move and one to select
- **Goal:** plan outings without asking anyone for help, and reach common actions in a few presses
- **Obstacle:** item-by-item scanning takes dozens of presses to reach a button, and he can't do drag gestures
- **In the design:** group scanning in reading order, an adjustable scan speed and no drag-only actions

> "If it takes 30 presses to reach the button, I'll ask someone, and I don't want to ask."

### Farida Khan, 58

A retired teacher, Farida has multiple sclerosis, which brings tremor and fatigue. She uses a power chair and represents 5 participants.

- **Input:** Android Voice Access first, and touch with extra-large targets when it's quiet
- **Goal:** visit her daughter and her book club without tiring trips, knowing beforehand whether the restroom is accessible
- **Obstacle:** tiny buttons and steppers, voice apps that need exact phrases, and long forms
- **In the design:** command hints on screen, synonyms, presets that replace steppers, and nothing timed

> "I know what I want to say. The app should understand me the first time."

## Release plan

I mapped the whole outing as a user story map and used it to scope release 1. The rule was that every step had to work with any one input method.

| Activity | Release 1 (tested) | Release 2 |
| --- | --- | --- |
| Get started | Choose an input method and target size on first launch | Import favorite places |
| Find a place | Filters for step-free entrance, restroom and parking, with the list first | A map that pans with buttons |
| Check accessibility | Yes, No or Not checked, with a photo and a date | Ask reviewers a question |
| Get there | A step-free route that avoids steep slopes | Report a broken elevator on the way |
| Track the trip | One action to start and stop, with km, active time and speed | Weekly and monthly trends |
| Review and share | Yes/no review questions with optional text | Photos in reviews |
| Connect | Later | Follow other users |

## Input methods

- **Touch.** Four large tiles make up the home screen. Targets are at least 44 px everywhere, and the main ones, such as tiles, list rows and buttons, are 56 to 150 px. Every action has a button. Nothing needs a drag, and nothing is timed.
- **Switch.** Switch access moves through the same focus order as a keyboard. I set a clear reading order and grouped it, which means the highlight steps through rows before it goes through the items in a row. Reaching *Find a place* takes 4 presses where it used to take 14. The highlight is a black ring inside a yellow one that stays visible on light and dark backgrounds. People can change the scan speed.
- **Voice.** Each screen shows the commands it understands, with synonyms ("find", "search", "look for"). Every visible label is also the control's spoken name, and Voice Access and Voice Control can target it. If voice doesn't work, tapping does.

I designed in Figma and turned each version into a Framer prototype. It ran in the phone's browser and worked with each person's own switch, voice or touch set-up.

### Main screens

![Three phone screens. Find a place: search results for cafes, each listing its step-free entrance and restroom with a last-checked date. Place details: a photo of the entrance ramp, then Yes, No or Not checked facts for the entrance, the door width, the restroom and parking, with buttons for a step-free route and a review. Track a trip: a large Stop tracking button above distance, active time, average speed and progress toward a weekly goal of 10 km.](assets/projects/wheelchair-access-interface/key-screens.webp)

1. **Find a place:** Accessibility facts and last-checked dates appear right in the results.
2. **Place details:** Yes, No or Not checked for each fact, with a photo and a date.
3. **Track a trip:** Distance and active time count toward a weekly goal, and one action stops the trip.

*The core flow, from a search to a tracked trip.*

## Accessibility standards

I used the enhanced (AAA) criteria of WCAG 2.1 wherever they applied. Two rules of my own came from the co-design sessions.

| Area | WCAG 2.1 AA | This design |
| --- | --- | --- |
| Text contrast | 4.5:1 (SC 1.4.3) | At least 7:1 for all text (SC 1.4.6, AAA), with 8.1:1 for the lowest pair |
| Target size | No AA requirement | At least 44 × 44 px (SC 2.5.5, AAA), and 56 to 150 px for the main targets |
| Timing | Time limits people can turn off, adjust or extend (SC 2.2.1) | No time limits at all (SC 2.2.3, AAA) |
| Gestures | A single-pointer way to do anything that uses a path gesture (SC 2.5.1) | No drag-only actions anywhere, and a map that pans with buttons |
| Focus | A visible focus indicator (SC 2.4.7) | A double ring, black inside yellow, visible on any background |

![The settings screen, How you use the app: target size set to Extra large, a switch for no drag gestures, scanning by groups with three scan speeds, and switches for showing voice commands on screen and confirming before posting a review.](assets/projects/wheelchair-access-interface/input-settings.webp)

*Target size, scan mode and speed, and voice hints are set once and used everywhere.*

## Testing

The same 12 people tested v1 in mid-February and v3 in late March, with v2 as an iteration in between. They did the same six tasks both times, which adds up to 72 attempts in each round. Each person used their own phone, or a test phone set up with their own access method. I counted a task as a success if they finished it with their own input method, without help and without an error they couldn't recover from.

| Task | v1 (Feb) | v3 (Mar) |
| --- | --- | --- |
| Find a cafe nearby with a step-free entrance | 11 of 12 | 12 of 12 |
| Check whether it has an accessible restroom, and when that was last checked | 5 of 12 | 12 of 12 |
| Start tracking a trip, then stop it | 12 of 12 | 12 of 12 |
| Set a weekly goal of 10 km | 6 of 12 | 12 of 12 |
| Plan a step-free route to a saved place | 5 of 12 | 9 of 12 |
| Rate and review the cafe's accessibility | 7 of 12 | 12 of 12 |

### Task success

![Bar chart of task success, v1 in February against v3 in March. All attempts: 64% to 96%, 46 to 69 of 72. Touch: 76% to 98%, 32 to 41 of 42. Switch: 42% to 92%, 5 to 11 of 12. Voice: 50% to 94%, 9 to 17 of 18.](assets/projects/wheelchair-access-interface/task-success.webp)

*Switch and voice users gained the most. Touch users did better as well.*

### Place details

![Two place pages for Blue Door Cafe side by side. v1, February: a paragraph of text with small icons, no photos and no dates; 5 of 12 participants found out whether it had an accessible restroom. v3, March: facts for step-free entrance, door width, accessible restroom and parking, each Yes, No or Not checked, and a line saying the place was checked by 3 users, last on 12 February 2023; 12 of 12 found the answer.](assets/projects/wheelchair-access-interface/place-details-v1-v3.webp)

- **v1 (February):** Text with small icons and no photos or dates. **5 of 12** found the answer.
- **v3 (March):** Every fact is yes, no or not checked, with a photo and a date. **12 of 12** found the answer.

*Task 2, "Does it have an accessible restroom, and when was that checked?", given to the same 12 participants in both rounds.*

### Changes from v1 to v3

| Area | v1 (Feb) | v3 (Mar) | Effect |
| --- | --- | --- | --- |
| Place details | A paragraph of text with small icons | Yes/no facts, each with a photo and a last-checked date | Restroom task: 5 → 12 of 12 |
| Weekly goal | A small stepper with 32 px buttons | Presets (5, 10 and 15 km), 56 px buttons, and "set goal to 10 km" by voice | Goal task: 6 → 12 of 12 |
| Switch scanning | Item by item, with 14 presses to reach Find a place | Groups in reading order, with 4 presses | Switch users: 5 → 11 of 12 tasks |
| Voice | Exact phrases only, with no hints | Command hints on screen, and synonyms accepted | Voice users: 9 → 17 of 18 tasks |
| Reviews | 24 px stars and a free-text box | 56 px rating faces and yes/no questions, with optional text | Review task: 7 → 12 of 12 |
| Routes | Shortest route by default | Step-free by default, avoiding steep slopes | Route task: 5 → 9 of 12 |

## Results

**Task success went up from 64% to 96%**, or from 46 to 69 of 72 attempts. **Switch users went from 42% to 92% and voice users from 50% to 94%**, while touch users improved from 76% to 98%. The restroom check, which only 5 of 12 people could finish in the first round, worked for **all 12 of 12** in the second.

The finished design meets the standards I set for it. **Every text color pair reaches at least 7:1**, the lowest being 8.1:1, and **every target is at least 44 px**. Reaching a place by switch takes **4 presses, down from 14**.

## Remaining work

Route planning is still the hardest task, and 9 of 12 people managed it in March. I'd like to test turn-by-turn guidance with switch and voice users. Because place facts are only as good as the last person who checked them, I would also pilot crowd-checked data with five venues.

Twelve people is a small sample, and two switch users can't speak for everyone who uses a switch. Still, the work I did for switch and voice made the app better for touch too, and I'd start from those input methods again.

## References

- Okoro, C. A., Hollis, N. D., Cyrus, A. C., & Griffin-Blake, S. (2018). Prevalence of disabilities and health care access by disability status and type among adults — United States, 2016. *MMWR. Morbidity and Mortality Weekly Report*, *67*(32), 882–887. [doi.org/10.15585/mmwr.mm6732a3](https://doi.org/10.15585/mmwr.mm6732a3)
- W3C. (2018, June 5). *Web Content Accessibility Guidelines (WCAG) 2.1* (W3C Recommendation). [w3.org/TR/2018/REC-WCAG21-20180605](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)
- Wobbrock, J. O., Kane, S. K., Gajos, K. Z., Harada, S., & Froehlich, J. (2011). Ability-based design: Concept, principles and examples. *ACM Transactions on Accessible Computing*, *3*(3), 1–27. [doi.org/10.1145/1952383.1952384](https://doi.org/10.1145/1952383.1952384)
- World Health Organization. (2008). *Guidelines on the provision of manual wheelchairs in less resourced settings*. [ncbi.nlm.nih.gov/books/NBK143782](https://www.ncbi.nlm.nih.gov/books/NBK143782/)
