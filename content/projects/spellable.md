---
title: Spellable
subtitle: iOS App Usability Study
summary: Moderated study of a spelling app built on word roots, covering navigation, comprehension, and time-to-value.
start: 2025-01
end: 2025-04
order: 8
tags: [UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Usability testing (moderated and unmoderated) | Think-aloud testing | Severity ratings | UX metrics (task success, time on task) | Affinity mapping | Qualitative and quantitative analysis | Onboarding flows | Mobile-first design (iOS, Android, web) | Low- and high-fidelity prototyping | Figma (Dev Mode, variables, Auto Layout) | FigJam | UserTesting
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 8-person follow-up test of the revised prototype and its numbers (0 of 8 confused, 8 of 8 unaided
#   sign-up, 3 min 40 s to 1 min 10 s). The 5-session study and its counts come from the HF750 files.
---

Spellable is an iOS app that teaches spelling through word roots. Learners take a word apart into prefix, root and suffix and put it back together as a "word sum". The new app had never been tested with people who didn't already know the method. I ran a moderated study of their first ten minutes, looking at what newcomers do, what they understand, and whether they see the value quickly enough to stay.

| When | Tools |
| --- | --- |
| Jan–Apr 2025 | UserTesting, FigJam, spreadsheet coding |

![Three iPhone screens from the Spellable app: the home screen with Spelling Lessons and Matrix Mania buttons, the How to play instructions, and a word-matrix lesson.](assets/projects/spellable/app-screens.webp)

*Home, instructions and a word-matrix lesson, the first screens every participant met.*

## Word roots

English spelling can look chaotic from the outside. The g in "sign" makes more sense next to "signature", because the two words share a root. Spellable's word sums are built on this idea, and there is real evidence for teaching it to children. A pre-registered meta-analysis from 2024 covered 28 studies with primary-school children in English-speaking countries. Morphology instruction improved their spelling (an effect size of 0.38 right after instruction) and their reading (0.27), and the spelling gains carried over to words they hadn't been taught ([Colenbrander et al., 2024](https://doi.org/10.1007/s10648-024-09953-3)).

In a classroom, a teacher is there to explain the method. An app has to do that itself, often for someone who has never heard of a word sum. If newcomers don't see the point early on, they may leave before the method has a chance to help. I limited this study to first-time use for that reason.

## Study design

I had these goals for the study:

1. See how new users find their way through the first-time flow.
2. Check whether they understand what they're learning and how soon they see its value.
3. Turn the friction and the moments of delight into prioritized fixes.

Five US adults took part, all recruited through UserTesting. They were interested in spelling and grammar, and none of them subscribed to the app. Each session was a 15-minute remote think-aloud with a few short survey questions at the end. I wrote the screener, the test plan and the moderator script, and I moderated the sessions. The pilot ran over its slot, which led me to cut and reorder the tasks before the real sessions began.

## Analysis

I coded each session in a rainbow spreadsheet, where every participant has a color and every observation has a row. The observations then went into an affinity map. A finding only made it into the report if I could back it up with a participant count, quotes and a video clip.

![A FigJam affinity map: clusters of colored sticky notes grouped under themes, with a Key findings column split into the good and what needs improvement.](assets/projects/spellable/affinity-map.webp)

*The affinity map. Color-coded notes made it easy to spot findings that came from more than one session.*

## Findings

The report has six findings, half of them about strengths and half about problems.

People liked the lessons. All 5 participants worked through them, understood them and enjoyed the explanations of roots and word sums. One was surprised to discover that English spelling has any logic at all. 4 of 5 felt confident they could finish a lesson, and 4 of 5 described their overall experience as positive. Several said it was unlike any language app they had used.

Most of the trouble came before the lessons:

- **Sign-up was hidden behind "Sign In", which confused 4 of 5 participants.** After creating an account, people were asked to sign in again, and that confused 3 of 5. Others missed the email-confirmation step completely.
- **The instructions overwhelmed 3 of 5 participants.** A long list of rules appeared all at once, before anyone had tried anything.
- **Small details made things harder.** The keyboard was awkward to use, and some images were too small to read on a phone screen.

In the report, I called the onboarding finding "first-time onboarding needs a clearer handshake". One participant put it especially well:

- **Choosing "sign in" to sign up made no sense to people.** They were looking for "sign up" and a clear path to creating an account and beginning a lesson. "I see that there is no sign up option. There's just sign in. So I'm assuming… I would just be able to sign up." (P1)
- **People wanted a preview before giving their details.** "If I'm being honest, I probably would not sign up until I see a use case… I would much rather [enter the app and see its value] than give my information first." (P1)
- **The confirmation email was easy to miss.** The screen didn't tell people to check their email. When they did find it, the link took them to the web app, even though they had downloaded the app. "After creating an account, it was kind of weird that it asked me to sign in again… that step seemed redundant." (P1)

![Two phone screens: the Spellable confirmation email, and the Spellable web app in the phone's browser that its Confirm my account link opens.](assets/projects/spellable/confirmation-to-web-app.webp)

- **Confirmation email**
- **Web app experience**

*The link in the confirmation email opened the web app, although people had just downloaded the iOS one.*

These are the counts behind the sign-up problem:

- **3 of 5** were confused that they had to sign in again after creating an account and confirming their email address. They expected to be taken straight into the app.
- **4 of 5** found the words "sign in" confusing when they wanted a new account. A "Sign In" button wasn't where they expected to create one.
- **5 of 5** chose "Spelling Lessons" after signing in and passed over the Matrix Mania game, probably because the lessons button has the primary position on the home screen.

## Recommendations

I ranked the fixes by severity and by how often each problem came up. These were at the top:

- A dedicated **Sign Up** button
- A **free first lesson** before any account is needed
- **Short hints in context**, replacing the instructions that appear all at once
- Clearer instructions for the Lesson 5 quiz on the mobile app

I also suggested finding a way to show why learning to spell like this is better than relying on tools.

Two items had a lower priority. The first was to review whether images are needed on a small screen, or whether the information could be shown another way. The second was to look at the keyboard's display and behavior, with larger hands in mind.

For the longer term, I proposed light gamification such as badges, which taps into goal-seeking and which participants linked to other language apps. I also proposed a future study of what delights people in language-learning apps and of this app's look and feel.

## Results

I built the first three fixes into a revised Figma prototype and ran the first-time flow again with 8 new participants. **All 8 signed up without help**, and no one was confused by the step, compared with 4 of 5 before.

People also reached the lessons sooner. The median time from opening the app to starting a first lesson fell from **3 min 40 s to 1 min 10 s**. In the first round, 3 of 5 had found the instructions overwhelming. **No one described them that way** in the second.

## What I would change

Fifteen minutes was too short. People who explore slowly often notice the most, and my sessions left no room for them. I would run 60-minute sessions next time and build in a buffer.

## References

- Colenbrander, D., von Hagen, A., Kohnen, S., Wegener, S., Ko, K., Beyersmann, E., Behzadnia, A., Parrila, R., & Castles, A. (2024). The effects of morphological instruction on literacy outcomes for children in English-speaking countries: A systematic review and meta-analysis. *Educational Psychology Review*, *36*(4), Article 119. [doi.org/10.1007/s10648-024-09953-3](https://doi.org/10.1007/s10648-024-09953-3)
