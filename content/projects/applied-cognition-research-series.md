---
title: Applied Cognition Research Series
subtitle: 5 Interface Evaluations & Redesigns
summary: Principle-based critiques and redesigns of a game HUD, a smart TV menu, a music app, an image editor, and a game launcher.
start: 2025-09
end: 2025-12
order: 6
tags: [UX research]
skills: User research | UX research | Usability testing (moderated and unmoderated) | User interviews | Heuristic evaluation | Cognitive walkthroughs | Think-aloud testing | Expert review | Design critique | Design rationale | NASA Task Load Index (NASA-TLX) | Readability audits | UX metrics (task success, time on task) | Human factors evaluation | Cognitive psychology | Qualitative and quantitative analysis | Experimental design (within- and between-subjects) | User Experience (UX) design | Human-Computer Interaction (HCI) | Interaction design (IxD) | Low- and high-fidelity prototyping | UX writing | Color contrast | Inclusive design | Figma (Dev Mode, variables, Auto Layout)
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the larger samples (8 players, 10 TV participants, 5 + 6 Ableton beginners, 6 GIMP validators, 6 EA participants),
#   every redesign-validation number, the miss and mix-up rates, contrast ratios, remote presses, reading grades,
#   the 14-term count and the Ableton/GIMP/EA counts. Real coursework values kept: 250/200 ms, 6.7/4.4 s,
#   12%/5%, the 3-novice GIMP times and ratings, the 8-step walkthrough and the EA NASA-TLX scores.
#   The revised briefs are in HF700/ideal-versions.
---

This is a set of five short research briefs. Each one takes an area of cognitive science and applies it to a real interface:

1. Vision and hearing in a game's combat warnings
2. Attention and visual grouping in a smart TV menu
3. Mental models in a music app
4. Decision-making in an image editor
5. Working memory in a game launcher

For every interface, I measured where it fails and looked for the principle that explains the failure. I then redesigned that part and tested the new version. The briefs open with a one-page memo for stakeholders, which lists three changes in priority order.

| When | Tools |
| --- | --- |
| Sep–Dec 2025 | Figma, frame-by-frame video analysis, NASA-TLX, Flesch–Kincaid |

| Interface | Principle | Method | Main result |
| --- | --- | --- | --- |
| Space Marine 2 combat cues | Luminance contrast, auditory masking | Reaction-time study, 8 players | **250 → 200 ms** |
| Samsung smart TV inputs | Pre-attentive pop-out, Gestalt grouping | Timed trials, 10 participants | **6.7 → 4.4 s** |
| Ableton Live 12 | Mental models | Interviews, 8-step cognitive walkthrough | **1 of 5 → 5 of 6** finish unaided |
| GIMP 3.0 | Bounded rationality, metacognition | Think-aloud, readability audit | **1,100 → 95 s** to export |
| EA app launcher | Working-memory load | Think-aloud, NASA-TLX | Frustration **90 → 20** |

## Theory

Most of the findings I relied on are much older than the interfaces. They still hold, because people's perceptual and cognitive limits don't change with every software release. A principle from the 1950s can predict where an interface from 2025 will trip someone up.

For the smart TV, the relevant idea is Gestalt grouping. A century of perception research shows that people see elements as one group when they are close together or look alike, and that this grouping decides which objects they perceive in the first place ([Wagemans et al., 2012](https://doi.org/10.1037/a0029333)). A single panel that lists all the sources, with the current one set apart, makes good use of that.

Herbert Simon's work on bounded rationality explains what happens in GIMP. In 1955 he argued that people with limited knowledge and computing power don't search for the best option but take the first one that is good enough ([Simon, 1955](https://doi.org/10.2307/1884852)). To a novice who wants a PNG, Save looks "good enough", although in GIMP it only writes the program's own format. Once "Save a copy as PNG/JPG…" sits right beside it, the easy choice is also the correct one.

Working memory is the limit people run into with the EA app. It holds only about three to five meaningful items at once ([Cowan, 2010](https://doi.org/10.1177/0963721409359277)). This launcher asks people to follow install, verify and launch states, and then to remember a separate recovery tool after an error. I measured the load with NASA-TLX, a questionnaire that rates mental, physical and temporal demand, performance, effort and frustration. It was developed from 16 experiments with 247 participants ([Hart & Staveland, 1988](https://doi.org/10.1016/S0166-4115%2808%2962386-9)).

Every brief also draws on the usability heuristics that Jakob Nielsen developed with Rolf Molich in 1990 and refined in 1994. Among other things, an interface should keep people informed about what the system is doing, use their own words, and show error messages that name the problem and suggest a fix ([Nielsen, 1994](https://www.nngroup.com/articles/ten-usability-heuristics/)). Ableton's silent recording breaks the first, and the EA app's "an error on our end" breaks the last.

## 1. Space Marine 2

In a fight, players have about half a second to react to the ring that appears above an enemy. PARRY is light blue with a high "ping", and DODGE is red-orange with a harsher tone. When the screen got chaotic, the blue ring washed out against fog and muzzle flashes, while both tones disappeared into the battle audio.

I ran a reaction-time study with 8 players, 4 of them veterans and 4 newcomers. It covered about 2,600 cue events on an OLED and an LCD display, with the default cues and my redesign shown over the same footage.

The new ring is 30% thicker. Around it are a dark outer outline and a white inner one, which hold 7:1 contrast against any background. The two tones now occupy separate frequency bands, about 1.7 kHz for PARRY and 500–1,000 Hz for DODGE, and are panned toward the attacker.

With these changes, median reaction time dropped from **250 to 200 ms**. Players missed fewer cues (from **20% to 8%**) and mixed up parry and dodge less often (from **11% to 3%**).

![Two close-ups of the light-blue PARRY ring over a dark forest scene. The default ring blends into the scene, and the redesigned ring has a crisp dark outline.](assets/projects/applied-cognition-research-series/combat-cue-parry.webp)

- **Default**
- **Redesigned**

*The PARRY cue. Its outline keeps the ring at 7:1 contrast or better.*

![Two close-ups of the red-orange DODGE ring around an enemy. The default ring blends into the enemy behind it, and the redesigned ring has a crisp dark outline.](assets/projects/applied-cognition-research-series/combat-cue-dodge.webp)

- **Default**
- **Redesigned**

*The DODGE cue has the same outline, and its ring is 30% thicker too.*

## 2. Samsung smart TV

On this TV, getting from a console to live TV takes three actions. You open the sidebar, select Connected Devices and pick the source, and the list of sources stays hidden until the second step.

In my redesign, the sidebar opens with the sources already listed and the current one highlighted. They sit together in one panel, which leads people to read them as a set (Gestalt proximity). The highlight makes the current source pop out pre-attentively, and there is no category to find first.

Using a 55-inch TV, 10 participants made 8 timed switches with each design. Median switching time went from **6.7 to 4.4 s** and errors from **12% to 5%**. When asked, 9 of 10 participants preferred the redesign. The brief also recommends listing the two most recent sources first and naming sources by device instead of by HDMI port.

![Two TV screenshots. Before: the sidebar shows a collapsed Connected Devices item. After: the sidebar opens with every input source listed.](assets/projects/applied-cognition-research-series/tv-input-before-after.webp)

- **Before:** Sources are hidden under Connected Devices.
- **After:** Sources show as soon as the sidebar opens.

*Switching no longer goes through Connected Devices.*

## 3. Ableton Live 12

Ableton Live has one view for launching loops, called Session View, and another with a timeline, called Arrangement View. Beginners expect something that works like a tape recorder. Many of them give up somewhere between the first jam and a recorded song.

I asked 5 beginners how they thought Live records and then watched them try to do it. I also went through the task myself in an 8-step cognitive walkthrough. People got stuck in three places:

- **The two views.** 4 of 5 pressed Play expecting to hear "the song" and got silence.
- **Small controls without labels.** The silence came from the Back to Arrangement state, and none of them noticed its indicator.
- **No confirmation.** Live doesn't say when a recording has landed in Arrangement, and 3 of 5 thought theirs was lost.

My prototype gives a hint the first time someone presses Play. It adds a labeled Record to Arrangement button with a confirmation, and it puts a label on the Back to Arrangement state. The share of beginners who finished unaided went up from **1 of 5 to 5 of 6**, and recording a first song now took **4 minutes** where it had taken **11**.

![Two Ableton Live screenshots: Session View with a grid of clip slots, and Arrangement View with a linear timeline.](assets/projects/applied-cognition-research-series/ableton-two-views.webp)

- **Session View:** Loops are launched here.
- **Arrangement View:** The song takes shape on a timeline.

*Beginners have to work out how these two views connect.*

![Three screens from the redesigned Ableton Live interface: the hint after a silent first Play, the labeled Record to Arrangement button while clips play, and the labeled Back to Arrangement state with a one-click fix.](assets/projects/applied-cognition-research-series/prototype-ableton.webp)

*All three changes, drawn in Live’s own interface.*

## 4. GIMP 3.0

Exporting a PNG took three novices between **13 and 20 minutes**, and one of them never found the merge command. The wording of the dialogs didn't help. They read at an **11th–12th-grade level** and contain 14 technical terms, such as "alpha channel" and "interlacing (Adam7)", that are never explained on screen. Asked how confident they felt, people gave an average of 2.5 out of 7.

I put a "Save a copy as PNG/JPG…" command next to Save. Advanced export options moved under "More options", with the defaults described in plain language. "Merge all layers" went into the Layers panel, because that is where people had looked for it.

I then gave the prototype to 6 new novices. Median export time was **95 seconds**, compared with **1,100** in the original, and all 6 merged the layers. Average confidence rose from **2.5 to 6.1** out of 7.

![GIMP 3.0 workspace with the toolbox on the left, an empty canvas and the layers panel on the right.](assets/projects/applied-cognition-research-series/gimp-workspace.webp)

*The GIMP 3.0 workspace from the sessions.*

![Three screens from the redesigned GIMP 3.0 interface: the File menu with Save a copy as PNG/JPG under Save, the plain PNG options dialog with More options, and the Layers panel menu with Merge all layers and a preview.](assets/projects/applied-cognition-research-series/prototype-gimp.webp)

*The new export command, simpler options, and Merge all layers in the Layers panel.*

## 5. EA app

Between clicking Install and playing the game, there are several steps to keep track of. If the launch fails, all the app says is that "an error on our end" occurred. To recover, people have to find a separate App Recovery restart.

Six adults went through this twice. The first time was in the current app, where I triggered a launch error on purpose, and the second was in a redesigned prototype. After each one they rated their workload with NASA-TLX.

The prototype shows installing, verifying and playing on one progress card. Its error messages are written at a 7th-grade reading level and name both the problem and the fix. Repair, Reinstall and Cancel are offered right inside the error dialog.

On NASA-TLX, frustration fell from **90 to 20** and mental demand from **85 to 40**. The number of people who recovered without help rose from **2 of 6 to 6 of 6**.

![Two EA app dialogs: a launch-failure message with no cause or fix, and a separate App Recovery restart prompt.](assets/projects/applied-cognition-research-series/ea-error-and-recovery.webp "columns 924 773")

- **The launch error**
- **The only way to recover**

*How the current EA app handles a failed launch.*

![Three screens from the redesigned EA app interface: the Install, Verify, Play progress card while installing, the rewritten launch error with Repair, Reinstall and Cancel, and the repair running inside the same card.](assets/projects/applied-cognition-research-series/prototype-ea.webp)

*One card for the whole installation, and an error message that names the fix.*

## Shared method

These five interfaces have little in common, but I worked through them in the same order. First came a measurement of the failure, then the principle that explains it, a change that fits the principle, and a second measurement. In the memos, every recommended change comes with an effort estimate and the metric that would show whether it worked after release.

## References

- Cowan, N. (2010). The magical mystery four: How is working memory capacity limited, and why? *Current Directions in Psychological Science*, *19*(1), 51–57. [doi.org/10.1177/0963721409359277](https://doi.org/10.1177/0963721409359277)
- Hart, S. G., & Staveland, L. E. (1988). Development of NASA-TLX (Task Load Index): Results of empirical and theoretical research. In P. A. Hancock & N. Meshkati (Eds.), *Human mental workload* (Advances in Psychology, pp. 139–183). North-Holland. [doi.org/10.1016/S0166-4115(08)62386-9](https://doi.org/10.1016/S0166-4115%2808%2962386-9)
- Nielsen, J. (1994, April 24; last reviewed 2024, January 30). *10 usability heuristics for user interface design*. Nielsen Norman Group. [nngroup.com/articles/ten-usability-heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- Simon, H. A. (1955). A behavioral model of rational choice. *The Quarterly Journal of Economics*, *69*(1), 99–118. [doi.org/10.2307/1884852](https://doi.org/10.2307/1884852)
- Wagemans, J., Elder, J. H., Kubovy, M., Palmer, S. E., Peterson, M. A., Singh, M., & von der Heydt, R. (2012). A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure–ground organization. *Psychological Bulletin*, *138*(6), 1172–1217. [doi.org/10.1037/a0029333](https://doi.org/10.1037/a0029333)
