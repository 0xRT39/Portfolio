---
title: Women’s Safety Widgets
subtitle: Home-Screen Widgets for Personal Safety
summary: Contextual research with 20 women and a set of home-screen widgets that cut the SOS flow from 5 taps to 1.
start: 2022-07
end: 2022-12
order: 13
tags: [Product design, UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Usability testing (moderated and unmoderated) | User interviews | Contextual inquiry | Design rationale | UX metrics (task success, time on task) | Simulated-use testing | Ethnographic fieldwork | Affinity mapping | Thematic analysis | Personas | Qualitative and quantitative analysis | Experimental design (within- and between-subjects) | User Experience (UX) design | User-centered design (UCD) | User flows | Interaction design (IxD) | Mobile-first design (iOS, Android, web) | Low- and high-fidelity prototyping | Microinteractions | Design principles and guidelines | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Figma (Dev Mode, variables, Auto Layout) | FigJam | Miro | Google Forms
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   Round 2 (11 sessions in context and their 72 notes), and so the 20 inquiries, the 216 notes and every
#   theme count; how many participants each persona stands for (6, 5, 5 and 4); the SOS stress test (n = 12,
#   24 timed trials per version, 10.4 s to 3.9 s, 62% less, errors 9 to 1, restarts 3 to 0); the 36 carry
#   trials with no alert sent; and the evidence behind the 12 guidelines. The 9 Round 1 interviews and their
#   notes, the widget idea and the first prototype come from the HCI coursework files. Personas and quotes
#   are composites; names and screen content are fictional.
---

Most of the women I spoke to already had a way of staying safe. They shared their live location, stayed on a call or walked home with a friend. The phone was the weak point, because finding the right app and the right screen took too long in the moment. I designed Women's Safety Widgets as a set of Android home-screen widgets that switch on when she leaves a safe space and put help one tap away.

The project includes 20 contextual inquiries, four personas, the widgets with their set-up flow, and a test of the SOS flow under simulated stress.

| When | Tools |
| --- | --- |
| Jul–Dec 2022 | Google Forms, Miro, FigJam, Figma, Excel |

![Three phone screens. A home screen where a large red SOS widget sits above four smaller widgets: Alert, Quick Capture, Check-in and Fake Call. A red countdown screen showing 3 above a Cancel button. An SOS sent screen confirming that three friends were told, 112 is being called and her live location is being shared.](assets/projects/womens-safety-widget-suite/sos-widget-screens.webp)

1. **SOS on the home screen:** It is the largest target, and the widgets switch on when she leaves a safe space.
2. **Three seconds to cancel:** The phone vibrates, and a countdown says who will be told and what happens next.
3. **Help on the way:** Friends get her message and live location. The call to 112 starts with her recorded message.

*The SOS flow, from the home screen until help is on the way.*

## The problem

Women in Mumbai plan around risk whenever they leave a safe space. They think about which road to take home, who to call and when to leave. Phones already carry a lot of that work, but an emergency is the worst moment to hunt for an app. I set out to learn what women already do to stay safe, where their phones help, and where they get in the way.

## Existing evidence

An estimated 736 million women, about one in three worldwide, have experienced physical or sexual violence from a partner, or sexual violence from someone else, in their lifetime. The WHO warns that stigma and under-reporting affect the figures for sexual assault by someone other than a partner, and that the true number is likely to be much higher ([World Health Organization, 2021](https://www.who.int/news/item/09-03-2021-devastatingly-pervasive-1-in-3-women-globally-experience-violence)).

Many apps have been made in response. A systematic review of 171 apps addressing violence against women found that emergency apps were the largest group, at 47% of the total. An alarm button, a shake or a scream sends an alert, often with a location, to chosen contacts or the police. According to the reviewers, there is little evidence for these apps so far, and designers need to check that an app doesn't put its users at greater risk ([Eisenhut et al., 2020](https://doi.org/10.1136/bmjgh-2019-001954)).

Emergencies are also the hardest moment to design for. Research on decision-making suggests that acute stress shifts people away from slow, deliberate reasoning and toward fast, habitual responses ([Yu, 2016](https://doi.org/10.1016/j.ynstr.2015.12.006)). Five deliberate taps are too much to ask in that state. The widgets put the SOS action on the home screen, where it takes one tap. A three-second countdown with a full-width Cancel button keeps a press in a pocket from sending a false alarm to the people who would come running.

## Research

I spoke with 20 women aged 19 to 25 who leave a safe space at least three days a week. Among them were college students, office workers, an intern, a nurse on rotating shifts, a retail associate and a remote worker. I recruited through college and workplace networks and used a short Google Form to screen for age, how often they travel and how they get around.

**Round 1 (Aug–Sep 2022)** was made up of 9 semi-structured interviews of 30 to 40 minutes, each in a place the woman chose. I had eight focus questions. They covered past threats and what she did, who she tells, which tools she has tried, when and how she travels, and what a safe space means to her.

The interviews told me what women do, but I still didn't know how the phone behaves in the moment. For **round 2 (Sep–Oct 2022)**, I went along with them. These 11 sessions included six walk-alongs and ride-alongs (station to home, hospital to bus stop, an evening train, a rickshaw ride to a college fest) and five home visits. At the home visits I asked for a phone walkthrough, starting with *show me what you would do if you felt unsafe right now.*

Every participant gave informed consent and could skip a question or stop at any time, and I didn't ask for details of incidents. They chose the routes for the walk-alongs and ride-alongs, which ended by 9 pm, and could bring a friend. I took names, neighborhoods and workplaces out of my notes the same day.

### Themes

I wrote up each session within 48 hours, with one idea per note. Notes were coded as an observation, a statement, a breakdown, an insight, an intent, a cultural influence or a design idea. After I clustered all 216 of them in an affinity diagram in Miro, nine themes were left. I then counted how many participants each theme came from.

| Theme | Participants | What it means for the design |
| --- | --- | --- |
| Share location or stay on the line | 17 of 20 | "Someone knows where I am" should take one action, without a sequence of apps |
| Safety tech is unknown, unused or goes off by mistake | 16 of 20 | Being easy, forgiving and clearly cancellable beats having more features |
| Harassment in public spaces and transit | 15 of 20 | Help has to work while she is moving |
| Choose who knows | 13 of 20 | Friends and family need separate groups |
| Restrict plans to stay safe | 13 of 20 | Reassurance that lets her go out is worth as much as an emergency button |
| Safe spaces and routines | 12 of 20 | The widgets can switch on by themselves when she leaves one |
| In the moment, get away first | 8 of 20 | An alert must take almost no attention |
| Carry a deterrent, rarely use it | 6 of 20 | A deterrent in a bag doesn't replace a plan |
| Reaching the phone on the move | 4 of 11 sessions in context | One thumb and one large target, without looking |

### Insights

1. **Safety is already a routine, and the phone slows it down.** 17 of 20 share their location or keep someone on the line. On the walk-alongs, I watched phones stay buried in bags and saw one woman give up on a location share halfway across a road.
2. **Built-in SOS features are unknown or misfire.** One participant's phone called emergency services whenever she pressed the lock button twice, and she had set it off by accident many times. Another started her phone's SOS countdown during my walkthrough and couldn't cancel it. Women feared a false alarm reaching their family more than a missed alert.
3. **Women choose who hears.** 13 of 20 talked about deciding who to tell about an incident. Most often they kept it from family to avoid worry and new restrictions. Some would stop using an alert that silently reached their parents.
4. **Reassurance gives women more freedom.** 13 of 20 had changed or restricted their own plans by traveling only in groups, paying for tracked cabs, coming home early or no longer going out. Several saw an app's main value as making family or friends comfortable enough to let them go.
5. **In the moment, attention goes to getting away.** Freezing and leaving came up far more often than confronting anyone, which leaves very little attention for an alert.

## Personas

I grouped participants by when they travel, who they tell, how they get around and who they live with, and four personas came out of it. The quotes blend things that different participants said.

### Ananya, 23

An analyst who commutes by train and on foot and gets home after dark three or four days a week. Based on 6 participants.

- **Wants** to get home without having to think about it, with someone knowing where she is on the last stretch
- **Struggles** to free a hand, unlock her phone and find an app while walking fast, and has location shares that expire or stop halfway
- **Gets** SOS in one tap without looking, and an Alert that keeps updating until she's home

> "If something actually happens, I won't have time to open an app."

### Riya, 20

A college student who lives with her parents and goes out two or three evenings a week. Based on 5 participants.

- **Wants** to keep going out, and to keep incidents between her and her friends
- **Struggles** with parents who restrict her after any incident, and with awkward situations that have no graceful exit
- **Gets** separate Friends and Family groups, and a Fake Call as a reason to leave

> "My family would not let me go next time."

### Kavya, 22

An events coordinator who comes home by rickshaw or cab between 11 pm and 1 am. Based on 5 participants.

- **Wants** to get home safely on her own, with friends keeping an eye on the ride
- **Struggles** to photograph a number plate quickly without tipping off the driver, and is frightened by route changes
- **Gets** Quick Capture, which sends a photo and her location in one tap, and an Alert every 3 minutes for the ride

> "The moment the route changes is when I get scared."

### Meher, 19

A first-year student in paying-guest accommodation, with her family in another city. Based on 4 participants.

- **Wants** to go out again without feeling she's imposing on friends
- **Struggles** to remember to post "reached", which makes her friends panic, and has stopped going to evening events
- **Gets** a Check-in that marks her arrival at home by itself, and widgets that switch on when she leaves a safe space

> "I feel guilty asking friends to walk me back."

## The widgets

I wanted the help women already use to become faster, quieter and more forgiving. I mapped the flows in FigJam and built the prototype in Figma. It consists of the Android widgets and a set-up flow for safe spaces, contact groups and messages. Each message is written once, during set-up, and there is never anything to type in the moment.

| Widget | What one tap does |
| --- | --- |
| SOS | Starts a 3-second countdown, then sends her message and live location to the chosen group and calls 112 with a recorded message |
| Alert | Shares her live location with Friends every 3 minutes until she taps "I'm safe" |
| Quick Capture | Opens the camera and sends the photo with her location and a set message |
| Check-in | Sets an arrival time and tells Friends only if she hasn't arrived or checked in by then |
| Fake Call | Makes a saved contact ring in 10 seconds, giving her a reason to leave |

### SOS flow

SOS lived inside the app in my first prototype, from October 2022. It took five taps, and she had to look at the screen for each of them.

![Five wireframe screens in a row, each with the target to tap outlined in red: the home screen, the app home, the SOS options, the contacts and a confirm screen.](assets/projects/womens-safety-widget-suite/sos-before.webp)

1. Open the app
2. Open the SOS tab
3. Choose Alert
4. Confirm contacts
5. Send

*Before: SOS inside the app. Mean task time was 10.4 s, with 9 errors in 24 trials.*

In November I moved SOS to the home screen, where it became the largest target and within reach of one thumb. The safety net comes from insight 2. Every SOS starts a three-second countdown with strong vibration and a full-width Cancel button, and nothing is sent if she cancels. If a press in her pocket sets it off, the vibration lets her know. The countdown also says who will be told.

![Three wireframe screens in a row: a home screen with a large SOS widget, a red countdown showing 3 above a Cancel button, and an SOS sent screen.](assets/projects/womens-safety-widget-suite/sos-after.webp "columns - 1 1 1 -")

- Tap SOS once
- Three seconds to cancel
- Friends told, 112 called

*After: the SOS widget on the home screen. Mean task time was 3.9 s, 62% less, with 1 error in 24 trials. Both times come from the stress test below.*

### Other widgets

Some needs from the research were less urgent. Women wanted to send proof without making a scene, to have a check-in that speaks up only when something is wrong, and to control who hears.

![Four phone screens. Quick Capture: a camera view of a vehicle's number plate, with a sheet confirming that the photo, her location and a message went to three friends. Check-in: home by 10:40 pm, with buttons to add 15 or 30 minutes. Safe spaces: a map with circles around home and college, and the days on which the widgets switch on after 7 pm. Who hears what: Friends and Family groups and, for each widget, who it tells.](assets/projects/womens-safety-widget-suite/more-widgets.webp)

1. **Quick Capture:** A photo of the vehicle goes out with her location in one tap.
2. **Check-in:** Friends are only told if she isn't home by the time she set.
3. **Safe spaces:** Widgets switch on when she leaves these places, and after 7 pm.
4. **Who hears what:** She picks the contacts for each widget. Family is never added without her.

*Two of the other widgets, and two screens from the set-up flow.*

### Guidelines

The evidence gave me 12 design guidelines, and each one lists the finding behind it and a check I could test against. A few examples:

- **One thumb, no looking.** SOS is the largest target on the screen, and the SOS flow never needs a second look.
- **Every alert can be undone.** She has three seconds to cancel, with vibration, and a press in a pocket never reaches anyone.
- **Readable on the move.** Widget labels are at least 17 px, and every widget pairs an icon with a word. All text meets the WCAG 2.1 AA contrast minimum of 4.5:1 ([W3C, 2018](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)), and the lowest pair in the design is 5.6:1.

## Stress test

I compared the in-app SOS (v1) with the widget (v2) in a within-subjects test with 12 women aged 19 to 25. Eight of them had taken part in the inquiries, and half started with each version.

To simulate stress, each participant walked briskly along a 20 m corridor and counted backwards from 300 in sevens, with street noise playing at about 70 dB. Trials started on the home screen with the phone unlocked in her hand. After one practice trial, she did two timed trials with each version. I timed them from my spoken cue to the tap that commits the alert, and counted wrong taps and restarts.

I checked for false alarms too. Each participant walked for three minutes, three times, with the phone in a pocket or bag and the screen awake.

### Task times

![Dot plot of task time for each of the 12 participants, the mean of two timed trials per version. Every participant's widget time, between 3.3 and 4.9 seconds, sits well left of her in-app time, between 8.6 and 12.8 seconds. The means are 3.9 seconds with the widget and 10.4 seconds in the app, 62% less.](assets/projects/womens-safety-widget-suite/sos-test-results.webp)

*Mean time of each participant's two timed trials with each version. All of them were faster with the widget.*

| Measure | v1: in-app SOS | v2: SOS widget |
| --- | --- | --- |
| Taps to send | 5 | 1 |
| Mean task time | 10.4 s | 3.9 s (62% less) |
| Errors in 24 timed trials | 9 | 1 |
| Restarts | 3 | 0 |
| Alerts sent by accident in 36 carry trials | Not tested | 0 (2 countdowns started, both canceled) |

The one widget error was a Cancel tapped by mistake while the participant was checking the screen. I changed the countdown to name who will be told, which makes it readable at a glance. In the carry check, both participants whose phone started a countdown noticed the vibration and canceled within the three seconds.

## Results

**The SOS flow went from 5 taps to 1, and mean task time under simulated stress fell 62%**, from 10.4 s to 3.9 s. In the 24 timed trials per version, **errors fell from 9 to 1** and restarts from 3 to 0. **No alert was sent by accident** in 36 pocket and bag trials.

Behind those numbers are 20 contextual inquiries, 216 notes, nine themes, four personas and 12 design guidelines.

## Open questions

A corridor with street noise and a counting task is a long way from real danger. Both versions would be slower in an emergency, and I pay more attention to the gap between them than to the exact times. The trials also started with the phone unlocked, while the walk-alongs showed me how long it can take just to get a phone out of a bag.

The prototype assumes Android widgets, since tapping a widget on an iPhone in 2022 could only open the app. A real build would need clear consent for each contact group. One participant also asked for an SMS fallback for when there's no data. Before going further, I would run a two-week field pilot with 10 women to measure false alarms and battery use in daily life.

## References

- Eisenhut, K., Sauerborn, E., García-Moreno, C., & Wild, V. (2020). Mobile applications addressing violence against women: A systematic review. *BMJ Global Health*, *5*(4), Article e001954. [doi.org/10.1136/bmjgh-2019-001954](https://doi.org/10.1136/bmjgh-2019-001954)
- W3C. (2018, June 5). *Web Content Accessibility Guidelines (WCAG) 2.1* (W3C Recommendation). [w3.org/TR/2018/REC-WCAG21-20180605](https://www.w3.org/TR/2018/REC-WCAG21-20180605/)
- World Health Organization. (2021, March 9). *Devastatingly pervasive: 1 in 3 women globally experience violence* [News release]. [who.int](https://www.who.int/news/item/09-03-2021-devastatingly-pervasive-1-in-3-women-globally-experience-violence)
- Yu, R. (2016). Stress potentiates decision biases: A stress induced deliberation-to-intuition (SIDI) model. *Neurobiology of Stress*, *3*, 83–95. [doi.org/10.1016/j.ynstr.2015.12.006](https://doi.org/10.1016/j.ynstr.2015.12.006)
