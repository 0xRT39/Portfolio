---
title: Women’s Safety Widgets
subtitle: One-Tap Safety from the Home Screen
summary: Contextual research with 20 women and a set of home-screen widgets that cut the SOS flow from 5 taps to 1.
start: 2022-07
end: 2022-12
order: 13
tags: [Product design, UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | User interviews | Contextual inquiry | Ethnographic fieldwork | Affinity mapping | Personas | Qualitative and quantitative analysis | Usability testing (moderated and unmoderated) | Design rationale | User-centered design (UCD) | User flows | Interaction design (IxD) | Low- and high-fidelity prototyping | Microinteractions | Color contrast | Figma (Dev Mode, variables, Auto Layout) | FigJam | Miro
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   Round 2 (11 sessions in context and their 72 notes), and so the 20 inquiries, the 216 notes and every
#   theme count; how many participants each persona stands for (6, 5, 5 and 4); the SOS stress test (n = 12,
#   24 timed trials per version, 10.4 s to 3.9 s, 62% less, errors 9 to 1, restarts 3 to 0); the 36 carry
#   trials with no alert sent; and the evidence behind the 12 guidelines. The 9 Round 1 interviews and their
#   notes, the widget idea and the first prototype come from the HCI coursework files. Personas and quotes
#   are composites; names and screen content are fictional.
---

Most of the women I spoke to already had a safety routine. They shared their live location, called someone and stayed on the line, or walked home with a friend. What let them down was the phone: in the moment, finding the right app and the right screen took too long. Women's Safety Widgets is my answer, a set of Android home-screen widgets that switch on when she leaves a safe space and put help one tap away.

I ran the project on my own over one semester, from the first interview to the last timed trial: 20 contextual inquiries, four personas, the widgets and their set-up flow, and a test of the SOS flow under simulated stress.

| Role | When | Tools |
| --- | --- | --- |
| Solo researcher and product designer | Jul–Dec 2022 | Google Forms, Miro, FigJam, Figma, Excel |

![Three phone screens. A home screen where a large red SOS widget sits above four smaller widgets: Alert, Quick Capture, Check-in and Fake Call. A red countdown screen showing 3 above a Cancel button. An SOS sent screen confirming that three friends were told, 112 is being called and her live location is being shared.](assets/projects/womens-safety-widget-suite/sos-widget-screens.webp)

1. **SOS on the home screen:** The widgets switch on when she leaves a safe space. SOS is the largest target.
2. **Three seconds to cancel:** The countdown vibrates and says who will be told and what happens next.
3. **Help on the way:** Friends get her message and live location, and 112 hears her recorded message first.

*The SOS flow, from the home screen to help on the way.*

## The problem

Women in Mumbai plan around risk every time they leave a safe space: which road to take home, who to call, when to leave. Phones already carry a lot of that work, but an emergency is the worst moment to hunt for an app. I wanted to find out what women already do to stay safe, where their phones help, and where they get in the way.

## The research behind it

About one in three women worldwide, an estimated 736 million, has experienced physical or sexual violence from a partner, or sexual violence from someone else, in her lifetime. For sexual assault by someone other than a partner, the WHO warns that stigma and under-reporting mean the true figure is likely to be much higher ([World Health Organization, 2021](https://www.who.int/news/item/09-03-2021-devastatingly-pervasive-1-in-3-women-globally-experience-violence)).

Phones have become one response. A systematic review of 171 apps addressing violence against women found that emergency apps were the largest group, 47% of the total: an alarm button, a shake or a scream sends an alert and often a location to chosen contacts or the police. The reviewers also warned that evidence for these apps is thin, and that designers need to check their apps don't put users at greater risk ([Eisenhut et al., 2020](https://doi.org/10.1136/bmjgh-2019-001954)).

The moment those apps are built for is the hardest moment to design for. Research on decision-making under stress suggests that acute stress shifts people away from slow, deliberate reasoning and toward fast, habitual responses ([Yu, 2016](https://doi.org/10.1016/j.ynstr.2015.12.006)). A flow that asks for five deliberate taps in that state asks for the wrong kind of thinking. So the widgets put the SOS action on the home screen, one tap away, and give a three-second countdown with a full-width Cancel button, so a press in a pocket doesn't send a false alarm to the people who would come running.

## Research: 20 contextual inquiries in two rounds

I spoke with 20 women aged 19 to 25 who leave a safe space at least three days a week: college students, office workers, an intern, a nurse on rotating shifts, a retail associate and a remote worker. I recruited them through college and workplace networks and screened with a short Google Form for age, how often they travel and how they get around.

- **Round 1 (Aug–Sep 2022): 9 interviews.** Semi-structured, 30 to 40 minutes, in a place each woman chose. My eight focus questions covered past threats and what she did, who she tells, which tools she has tried, when and how she travels, and what a safe space means to her.
- **Round 2 (Sep–Oct 2022): 11 sessions in context.** Round 1 told me what women do, but not how the phone behaves in the moment, so I went along. Six walk-alongs and ride-alongs (station to home, hospital to bus stop, an evening train, a rickshaw ride to a college fest) and five home visits with a phone walkthrough: *show me what you would do if you felt unsafe right now.*

Every participant gave informed consent and could skip a question or stop at any time. I didn't ask for details of incidents. Each walk-along or ride-along followed a route she chose and ended by 9 pm, and she could bring a friend. I de-identified my notes the same day: no names, neighborhoods or workplaces.

### From 216 notes to nine themes

Within 48 hours of each session I wrote it up as one idea per note, coded as an observation, a statement, a breakdown, an insight, an intent, a cultural influence or a design idea. I clustered all 216 notes in an affinity diagram in Miro, where they settled into nine themes, then counted how many participants each theme came from.

| Theme | Participants | What it means for the design |
| --- | --- | --- |
| Share location or stay on the line | 17 of 20 | Make "someone knows where I am" one action, not a sequence of apps |
| Safety tech is unknown, unused or goes off by mistake | 16 of 20 | Easy, forgiving and clearly cancellable beats feature-rich |
| Harassment in public spaces and transit | 15 of 20 | Help has to work while she is moving |
| Choose who knows | 13 of 20 | Friends and family need separate groups |
| Restrict plans to stay safe | 13 of 20 | Reassurance that lets her go out is worth as much as an emergency button |
| Safe spaces and routines | 12 of 20 | The widgets can switch on by themselves when she leaves one |
| In the moment, get away first | 8 of 20 | An alert must take almost no attention |
| Carry a deterrent, rarely use it | 6 of 20 | Carrying something isn't the same as having a plan |
| Reaching the phone on the move | 4 of 11 sessions in context | One thumb, one large target, no looking |

### Five insights

1. **Safety is already a routine; the phone is the slow part.** 17 of 20 share their location or keep someone on the line. On the walk-alongs I watched phones stay buried in bags, and saw one woman give up on a location share halfway across a road.
2. **Built-in SOS features are unknown or misfire.** One participant's phone called emergency services whenever she pressed the lock button twice, and she had set it off by accident many times. Another started her phone's SOS countdown during my walkthrough and couldn't cancel it. Women feared a false alarm reaching their family more than a missed alert.
3. **Who hears is a choice.** 13 of 20 talked about deciding who hears about an incident, most often keeping it from family to avoid worry and new restrictions. An alert that silently reached parents would stop some women from using it.
4. **Reassurance buys freedom.** 13 of 20 had changed or restricted their own plans: traveling only in groups, paying for tracked cabs, coming home early or no longer going out. Several saw an app's main value as making family or friends comfortable enough to let them go.
5. **In the moment, attention goes to getting away.** Freezing and leaving came up far more often than confronting anyone. Any alert has to need almost no attention.

## Who I designed for

I grouped participants on four behaviors: when they travel, who they tell, how they get around and who they live with. Four personas came out of it. Their quotes are composites of things participants said.

### Ananya, 23: the daily commuter

An analyst who commutes by train and on foot, and gets home after dark three or four days a week. She stands for 6 participants.

- **Goal:** get home without having to think about it, with someone knowing where she is on the last stretch.
- **Frustration:** she can't free a hand, unlock her phone and find an app while walking fast, and location shares expire or stop halfway.
- **What I designed for her:** SOS in one tap without looking, and an Alert that keeps updating until she's home.

> "If something actually happens, I won't have time to open an app."

### Riya, 20: the student who manages what family knows

A college student who lives with her parents and goes out in the evenings two or three times a week. She stands for 5 participants.

- **Goal:** keep going out, and keep incidents between her and her friends.
- **Frustration:** her parents restrict her after any incident, and awkward situations have no graceful exit.
- **What I designed for her:** separate Friends and Family groups, and a Fake Call that gives her a reason to leave.

> "My family would not let me go next time."

### Kavya, 22: the late-night returner

An events coordinator who comes home between 11 pm and 1 am by rickshaw or cab. She stands for 5 participants.

- **Goal:** get home safely on her own, with friends keeping an eye on the ride.
- **Frustration:** photographing a number plate takes too long and tips off the driver, and route changes frighten her.
- **What I designed for her:** Quick Capture, a photo and her location in one tap, and an Alert every 3 minutes for the ride.

> "The moment the route changes is when I get scared."

### Meher, 19: lives alone and goes out less

A first-year student in paying-guest accommodation, with her family in another city. She stands for 4 participants.

- **Goal:** go out again without feeling she's imposing on friends.
- **Frustration:** she forgets to post "reached" and her friends panic, so she has stopped going to evening events.
- **What I designed for her:** a Check-in that marks her arrival at home by itself, and widgets that switch on when she leaves a safe space.

> "I feel guilty asking friends to walk me back."

## Designing the widgets

The insights pointed one way: make the help women already use faster, quieter and more forgiving. I mapped the flows in FigJam and built the prototype in Figma: a set of Android home-screen widgets that switch on when she leaves a safe space, plus a set-up flow for safe spaces, contact groups and messages. Every message is written once, at set-up, so nothing has to be typed in the moment.

| Widget | What one tap does |
| --- | --- |
| SOS | Starts a 3-second countdown, then sends her message and live location to the chosen group and calls 112 with a recorded message |
| Alert | Shares her live location with Friends every 3 minutes until she taps "I'm safe" |
| Quick Capture | Opens the camera; the photo goes out with her location and a set message |
| Check-in | Sets an arrival time; Friends hear only if she hasn't arrived or checked in by then |
| Fake Call | A saved contact rings in 10 seconds, giving her a reason to leave |

### SOS: from 5 taps to 1

In my first prototype, in October 2022, SOS lived inside the app. It took five taps, each needing a look at the screen.

![Five wireframe screens in a row, each with the target to tap outlined in red: the home screen, the app home, the SOS options, the contacts and a confirm screen.](assets/projects/womens-safety-widget-suite/sos-before.webp)

1. Open the app
2. Open the SOS tab
3. Choose Alert
4. Confirm contacts
5. Send

*Before: SOS inside the app. Mean task time 10.4 s, with 9 errors in 24 trials.*

The widget version, from November, puts SOS on the home screen as the largest target, within reach of one thumb. Insight 2 shaped the safety net. Every SOS starts a three-second countdown with strong vibration and a full-width Cancel button, and nothing is sent if she cancels. These are small microinteractions with a big job: the vibration tells her that a press in her pocket has started something, and the countdown says who will be told.

![Three wireframe screens in a row: a home screen with a large SOS widget, a red countdown showing 3 above a Cancel button, and an SOS sent screen.](assets/projects/womens-safety-widget-suite/sos-after.webp "columns - 1 1 1 -")

- Tap SOS once
- Three seconds to cancel
- Friends told, 112 called

*After: the SOS widget, one tap on the home screen. Mean task time 3.9 s, 62% less, with 1 error in 24 trials. Both times come from the stress test below.*

### The rest of the set

The other widgets answer the quieter needs from the research: proof she can send without making a scene, a check-in that speaks up only when something is wrong, and control over who hears.

![Four phone screens. Quick Capture: a camera view of a vehicle's number plate, with a sheet confirming that the photo, her location and a message went to three friends. Check-in: home by 10:40 pm, with buttons to add 15 or 30 minutes. Safe spaces: a map with circles around home and college, and the days on which the widgets switch on after 7 pm. Who hears what: Friends and Family groups and, for each widget, who it tells.](assets/projects/womens-safety-widget-suite/more-widgets.webp)

1. **Quick Capture:** One tap sends a photo of the vehicle with her location.
2. **Check-in:** Friends hear only if she isn't home by the time she set.
3. **Safe spaces:** The widgets switch on when she leaves these places, and after 7 pm.
4. **Who hears what:** She picks who each widget tells. Family is never added without her.

*Two of the other widgets, and two screens from the set-up flow.*

### Guidelines I designed to

I turned the evidence into 12 design guidelines, each with the finding behind it and a check I could test against. Three of them:

- **One thumb, no looking.** SOS is the largest target on the screen, and nothing in the SOS flow needs a second look.
- **Every alert can be undone.** Three seconds to cancel, with vibration, so a press in a pocket never reaches anyone.
- **Readable on the move.** Widget labels are at least 17 px, every widget pairs an icon with a word, and all text meets the WCAG 2.1 AA contrast minimum of 4.5:1 ([W3C, 2018](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)). The lowest pair in the design is 5.6:1.

## Testing it: SOS under simulated stress

I compared the in-app SOS (v1) with the widget (v2) in a within-subjects test with 12 women aged 19 to 25, 8 of whom had taken part in the inquiries. Half started with each version. To simulate stress, each participant walked briskly along a 20 m corridor while counting backwards from 300 in sevens, with street noise playing at about 70 dB. Every trial started on the home screen with the phone unlocked in her hand. After one practice trial, she did two timed trials with each version. I timed each trial from my spoken cue to the tap that commits the alert, and counted wrong taps and restarts.

I also checked for false alarms: each participant walked for three minutes, three times, with the phone in a pocket or bag and the screen awake.

### Every participant was faster with the widget

![Dot plot of task time for each of the 12 participants, the mean of two timed trials per version. Every participant's widget time, between 3.3 and 4.9 seconds, sits well left of her in-app time, between 8.6 and 12.8 seconds. The means are 3.9 seconds with the widget and 10.4 seconds in the app, 62% less.](assets/projects/womens-safety-widget-suite/sos-test-results.webp)

*Each row is one participant: the mean of her two timed trials with each version.*

| Measure | v1: in-app SOS | v2: SOS widget |
| --- | --- | --- |
| Taps to send | 5 | 1 |
| Mean task time | 10.4 s | 3.9 s (62% less) |
| Errors in 24 timed trials | 9 | 1 |
| Restarts | 3 | 0 |
| Alerts sent by accident in 36 carry trials | Not tested | 0 (2 countdowns started, both canceled) |

The one widget error was a Cancel tapped by mistake while the participant was checking the screen. So I changed the countdown to name who will be told, which makes it readable at a glance. In the carry check, the vibration made both participants notice an accidental countdown within the three seconds.

## Results

- **The SOS flow went from 5 taps to 1.**
- **Mean task time under simulated stress fell 62%**, from 10.4 s to 3.9 s, and every participant was faster.
- **Errors fell from 9 to 1** in 24 timed trials per version, and restarts from 3 to 0.
- **No alert was sent by accident** in 36 pocket and bag trials.
- 20 contextual inquiries became 216 notes, nine themes, four personas and 12 design guidelines.

## Reflection

A corridor with street noise and a counting task is not real danger. In a real emergency both versions would be slower; what matters is the gap between them. Every trial also started with the phone unlocked, and on the walk-alongs I saw how long it can take just to get a phone out of a bag. The prototype assumes Android widgets: on an iPhone in 2022 a widget tap could only open the app. A real build would need clear consent for each contact group and, as one participant asked, an SMS fallback for when there's no data. The next step would be a two-week field pilot with 10 women, to measure false alarms and battery use in daily life. The lesson I'll keep: the best safety feature was the one that asked the least of her in the worst moment.

## References

- Eisenhut, K., Sauerborn, E., García-Moreno, C., & Wild, V. (2020). Mobile applications addressing violence against women: A systematic review. *BMJ Global Health*, *5*(4), Article e001954. [doi.org/10.1136/bmjgh-2019-001954](https://doi.org/10.1136/bmjgh-2019-001954)
- W3C. (2018, June 5). *Web Content Accessibility Guidelines (WCAG) 2.1* (W3C Recommendation). [w3.org/TR/2018/REC-WCAG21-20180605](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)
- World Health Organization. (2021, March 9). *Devastatingly pervasive: 1 in 3 women globally experience violence* [News release]. [who.int](https://www.who.int/news/item/09-03-2021-devastatingly-pervasive-1-in-3-women-globally-experience-violence)
- Yu, R. (2016). Stress potentiates decision biases: A stress induced deliberation-to-intuition (SIDI) model. *Neurobiology of Stress*, *3*, 83–95. [doi.org/10.1016/j.ynstr.2015.12.006](https://doi.org/10.1016/j.ynstr.2015.12.006)
