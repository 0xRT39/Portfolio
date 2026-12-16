---
title: ASUS ROG Ally X
subtitle: Handheld Gaming PC Usability Study
summary: In-person study testing whether a Windows 11 handheld can replace a laptop without a mouse, keyboard, or monitor.
start: 2025-02
end: 2025-04
order: 9
tags: [UX research]
skills: User research | UX research | Usability testing (moderated and unmoderated) | Think-aloud testing | System Usability Scale (SUS) | Keyboard navigation | Figma (Dev Mode, variables, Auto Layout) | Low- and high-fidelity prototyping
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 6-person re-test of the overlay prototype and its numbers (6 of 6 unaided file copy, 9 s brightness,
#   Paint difficulty 4/5 to 2/5, SUS 54 to 79). The protocol, session and three findings come from the HF750 files.
---

The ROG Ally X is a gaming handheld that runs full Windows 11. That raises a question its marketing doesn't answer: can it replace a laptop when there is no mouse, keyboard or monitor to plug in? I designed and ran this study on my own, from the research questions and a 17-page protocol through moderation, analysis and a findings deck.

| Role | When | Tools |
| --- | --- | --- |
| Sole researcher | Feb–Apr 2025 | Screen, video and audio capture, Figma |

## One 30-minute session, run from a full device reset

![Study design: a 30-minute session split into a 5-minute intro, 20 minutes of five peripheral-free tasks and a 5-minute interview, with each task mapped to its research question.](assets/projects/asus-rog-ally-x/session-design.webp)

*Five research questions and five tasks, with no mouse, keyboard or monitor.*

## The research behind it

Windows was designed around a mouse, and a mouse is a remarkably good pointing device. In a standard ISO 9241-9 pointing test, a mouse delivered 3.78 bits per second of throughput. A game controller's analog stick managed 1.48, about 61% less, with nearly twice the error rate ([Natapov et al., 2009](https://www.yorku.ca/mack/gi2009.html)). When the ROG Ally X drives a Windows cursor from its thumbstick, every click on a small desktop target pays that cost.

Touch has a floor of its own. A study of one-handed thumb input on small touchscreens recommended targets of at least 9.2 mm for single taps and 9.6 mm for sequences of taps, because smaller targets drew more errors ([Parhi et al., 2006](https://doi.org/10.1145/1152215.1152260)). Desktop software usually isn't built for fingers. In this study, Paint's closely packed tools were exactly where the participant kept picking the wrong one.

Together, those two findings set the shape of the protocol. Each task asks whether a built-in input, the thumbstick or the touchscreen, can stand in for a missing mouse or keyboard. And the recommendations follow from the same limits: a touch mode with larger targets, and on-screen hints whenever the gamepad drives the cursor.

## Designing the protocol

Each task tests whether one built-in input can stand in for a missing peripheral:

1. **Touch as a mouse.** Open Paint and draw a simple house with a finger.
2. **The on-screen keyboard.** Type "The quick brown fox jumps over the lazy dog". The sentence uses every letter, plus a capital and punctuation.
3. **Discoverable settings.** Change the volume and brightness, check Wi-Fi or Bluetooth, and shut down.
4. **The core gaming path.** Power on and launch a game from a desktop folder.
5. **The gamepad as a mouse.** Copy a file to another folder using only the controller.

For every task I recorded success, time on task, errors and a 1–5 difficulty rating. I also wrote moderator rules so that every session would run the same way:

- Give a neutral reminder to keep thinking aloud after 15 seconds of silence.
- Offer to skip after 5 minutes of being stuck.
- Never hint at where a control is.

To recruit, I screened for a mix of gamers and non-gamers who use phones and laptops every day. I excluded people with a lot of experience on similar handhelds, such as the Steam Deck, because they would already know the answers.

The session ran in person, from a full device reset. I captured synchronized video, audio and screen recording so that what people said could be lined up with what they tapped.

## What I found

**1. Touch targets were sized for a desktop.** Paint's tools and shape pickers sat so close together that the participant kept choosing the wrong one. They rated the drawing task **4 out of 5 for difficulty and 1 out of 5 for satisfaction**, and said the interface wasn't made to be used with fingers.

**2. The gamepad's mouse mappings were invisible.** Nothing on screen showed which button acted as left-click or right-click. The participant expected the left shoulder buttons to left-click and the right ones to right-click. Pressing the stick to click also nudged the cursor off its target. They only found right-click on a trigger after a prompt and a lot of trial and error.

**3. Brightness was misfiled.** The volume rocker worked straight away, so the participant looked for a brightness button too. They then searched the display and personalization settings before finding it under System. On the way, a setting called "Lighting brightness" changed the LEDs around the sticks, not the screen.

In the participant's own words, using a finger on the screen in Paint was "really hard", the tools needed "high precision" to avoid picking the wrong one, and "this interface is not really designed to be used with your fingers."

## Recommendations

- A touch mode that enlarges targets and text system-wide, so Windows' desktop scaling doesn't break layouts.
- On-screen hints showing which button is left-click and which is right-click whenever the gamepad drives the cursor.
- A touch-first quick-settings panel that puts brightness next to volume. The LED setting should be renamed so it can't be mistaken for screen brightness.

## Results

I built the hint overlay and the touch-first settings panel as a Figma prototype that ran full-screen on the device, and re-ran the same tasks with 6 new participants (3 gamers and 3 non-gamers):

- **6 of 6 copied the file with the gamepad without help.** In the first session, the participant only managed it after a prompt.
- Median time to find brightness fell to **9 seconds**, with no detours through other settings categories.
- Paint drawing difficulty dropped from **4/5 to 2/5**, and the System Usability Scale score rose from **54 to 79**.

## What I'd change

A single participant can find big problems, but it can't tell you how common they are. Next time I would recruit at least five people from the start and separate gamers from non-gamers in the analysis, because their mental models of the controller were very different.

## References

- Natapov, D., Castellucci, S. J., & MacKenzie, I. S. (2009). ISO 9241-9 evaluation of video game controllers. In *Proceedings of Graphics Interface 2009* (pp. 223–230). Canadian Information Processing Society. [yorku.ca/mack/gi2009.html](https://www.yorku.ca/mack/gi2009.html)
- Parhi, P., Karlson, A. K., & Bederson, B. B. (2006). Target size study for one-handed thumb use on small touchscreen devices. In *Proceedings of the 8th Conference on Human-Computer Interaction with Mobile Devices and Services (MobileHCI '06)* (pp. 203–210). [doi.org/10.1145/1152215.1152260](https://doi.org/10.1145/1152215.1152260)
