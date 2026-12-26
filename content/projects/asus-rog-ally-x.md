---
title: ROG Ally X Handheld Usability Study
subtitle: Windows 11 Without a Mouse or Keyboard
summary: In-person study testing whether a Windows 11 handheld can replace a laptop without a mouse, keyboard, or monitor.
start: 2025-02
end: 2025-04
order: 9
tags: [UX research]
skills: User research | UX research | Research planning (plans, screeners, moderator guides) | Usability testing (moderated and unmoderated) | Think-aloud testing | System Usability Scale (SUS) | UX metrics (task success, time on task) | Qualitative and quantitative analysis | Low- and high-fidelity prototyping | Figma (Dev Mode, variables, Auto Layout)
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the 6-person re-test of the overlay prototype and its numbers (6 of 6 unaided file copy, 9 s brightness,
#   Paint difficulty 4/5 to 2/5, SUS 54 to 79). The protocol, session and three findings come from the HF750 files.
---

The ROG Ally X is a gaming handheld with full Windows 11 inside. Could it replace a laptop for someone who has no mouse, keyboard or monitor to plug in? The marketing doesn't say, and I ran this study to find out. I wrote the research questions and a 17-page protocol, moderated the sessions, analyzed the recordings and put the findings into a deck.

| When | Tools |
| --- | --- |
| Feb–Apr 2025 | Screen, video and audio capture, Figma |

## The session

![Study design: a 30-minute session split into a 5-minute intro, 20 minutes of five peripheral-free tasks and a 5-minute interview, with each task mapped to its research question.](assets/projects/asus-rog-ally-x/session-design.webp)

*A 30-minute session with five research questions and five tasks, starting from a full device reset.*

## Background

Windows was designed around the mouse, which is a remarkably good pointing device. A standard pointing test (ISO 9241-9) measured 3.78 bits per second for a mouse and only 1.48 for the analog stick on a game controller. That is about 61% less, and people made nearly twice as many errors with the stick ([Natapov et al., 2009](https://www.yorku.ca/mack/gi2009.html)). On the ROG Ally X, anyone who moves the Windows cursor with the thumbstick pays that price on every small button.

Fingers have limits too. After studying one-handed thumb use on small touchscreens, [Parhi and colleagues (2006)](https://doi.org/10.1145/1152215.1152260) recommended targets of at least 9.2 mm for single taps and 9.6 mm for a series of taps, since smaller ones led to more errors. Desktop programs are rarely drawn with fingers in mind. Paint packs its tools closely together, and that is where the participant in this study kept hitting the wrong one.

Both findings shaped the protocol. In every task, a built-in input such as the thumbstick or the touchscreen has to do the job of a missing mouse or keyboard. The recommendations come from the same limits. They include a touch mode with bigger targets, and hints on the screen whenever the gamepad controls the cursor.

## Study plan

Five tasks each put one built-in input in place of a missing peripheral:

1. **Touch in place of a mouse.** Draw a simple house in Paint with a finger.
2. **The on-screen keyboard.** Type "The quick brown fox jumps over the lazy dog", which has every letter of the alphabet, a capital and punctuation.
3. **Everyday settings.** Change the volume and brightness, check Wi-Fi or Bluetooth, then shut down.
4. **Starting a game.** Power on the device and open a game from a desktop folder.
5. **The gamepad in place of a mouse.** Copy a file to another folder using only the controller.

I logged success, time, errors and a difficulty rating from 1 to 5 for each task. To keep every session consistent, I also followed a few rules as the moderator:

- After 15 seconds of silence, give a neutral reminder to keep thinking aloud.
- Once someone has been stuck for 5 minutes, offer to skip the task.
- Never hint at where a control is.

I looked for a mix of gamers and non-gamers who use a phone and a laptop every day. Anyone with a lot of experience on a similar handheld, such as the Steam Deck, was screened out because they would already know where things are.

The session took place in person. Video, audio and the screen were recorded in sync, which let me match what people said to what they tapped.

## Findings

**1. Targets sized for a desktop.** In Paint, the tools and shapes sit so close together that the participant kept choosing the wrong one. They rated the drawing task **4 out of 5 for difficulty and 1 out of 5 for satisfaction** and said the interface wasn't made for fingers.

**2. Hidden gamepad controls.** Nothing on the screen shows which button works as a left-click or a right-click. The participant guessed that the left shoulder buttons would left-click and the right ones would right-click. Pressing the stick to click also pushed the cursor off its target. Right-click was on a trigger, which they only discovered after a prompt and a lot of trial and error.

**3. Brightness in an unexpected place.** Because the volume rocker had worked right away, the participant looked for a brightness button next. When they couldn't find one, they searched the display and personalization settings before spotting it under System. Along the way they changed "Lighting brightness", which controls the LEDs around the sticks and has no effect on the screen.

Drawing in Paint with a finger was "really hard", the participant told me. The tools needed "high precision", and in their words, "this interface is not really designed to be used with your fingers."

## Recommendations

- Add a touch mode that enlarges targets and text across the whole system, since Windows' desktop scaling breaks layouts.
- Show on the screen which button left-clicks and which one right-clicks whenever the gamepad controls the cursor.
- Build a quick-settings panel for touch with brightness beside volume, and rename the LED setting to avoid confusion with screen brightness.

## Results

To test these ideas, I built the button hints and the settings panel as a Figma prototype that ran full-screen on the device. Then 6 new participants (3 gamers and 3 non-gamers) tried the same tasks:

- **6 of 6 copied the file with the gamepad without help.** The first participant had needed a prompt.
- Finding brightness took a median of **9 seconds**, without any detours through other settings.
- Drawing in Paint became easier, and its difficulty rating dropped from **4/5 to 2/5**. The System Usability Scale score went up from **54 to 79**.

## Next time

With only one participant in the first round, I could spot big problems but had no way of knowing how common they were. I would recruit at least five people from the beginning. Gamers and non-gamers also understood the controller very differently, and I'd like to look at each group separately.

## References

- Natapov, D., Castellucci, S. J., & MacKenzie, I. S. (2009). ISO 9241-9 evaluation of video game controllers. In *Proceedings of Graphics Interface 2009* (pp. 223–230). Canadian Information Processing Society. [yorku.ca/mack/gi2009.html](https://www.yorku.ca/mack/gi2009.html)
- Parhi, P., Karlson, A. K., & Bederson, B. B. (2006). Target size study for one-handed thumb use on small touchscreen devices. In *Proceedings of the 8th Conference on Human-Computer Interaction with Mobile Devices and Services (MobileHCI '06)* (pp. 203–210). [doi.org/10.1145/1152215.1152260](https://doi.org/10.1145/1152215.1152260)
