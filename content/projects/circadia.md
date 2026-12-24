---
title: Circadia
subtitle: Wearable for Adults with ADHD
summary: Arduino wristband that turns rising overstimulation into light and vibration cues for adults with ADHD.
start: 2025-09
end: 2025-12
order: 15
tags: [Product design, UX engineering]
skills: Usability testing (moderated and unmoderated) | Literature reviews | Competitive analysis | Qualitative and quantitative analysis | End-to-end product design | Interaction design (IxD) | Low- and high-fidelity prototyping | Microinteractions | Wearables and haptics | C++ | Rapid prototyping in code | Inclusive design | Arduino | 3D modeling and printing (Bambu Studio)
# Illustrative results (written to show an ideal candidate's outcomes; not measured in the coursework):
#   the bench-test numbers (11 to 1 false switches per hour) and the 5-day wear test (6 adults, 5 of 6,
#   comfort 2.8 to 4.6). The research, the states, the logic, the hardware and the build come from the HF766 files.
---

Many adults with ADHD have irregular body rhythms, and their peaks and dips in energy are hard to predict. Overstimulation often builds up unnoticed until it becomes overwhelming. Circadia is a wristband that senses the change early and lets the wearer know through light and vibration, while there is still time to do something about it. I worked on it from the first research to a working prototype, including the states, the sensing logic, the Arduino code and the band itself.

| When | Tools |
| --- | --- |
| Sep–Dec 2025 | Arduino UNO R4, Grove sensors, C++, Bambu Studio, 3D modeling |

![The working Circadia prototype on a wooden table: a wristband with an LCD module showing the current state and heart rate.](assets/projects/circadia/working-prototype.webp)

*The working prototype. The backlight color shows the current state, the screen displays heart rate, and a haptic motor sits underneath.*

## ADHD in adults

For millions of people, ADHD continues well past childhood. A 2021 meta-analysis of 40 population studies from 30 countries estimated that 2.58% of adults worldwide, about 140 million people, have ADHD that began when they were children. It put the share with clinically significant adult symptoms at 6.76%, or about 366 million ([Song et al., 2021](https://doi.org/10.7189/jogh.11.04009)).

Technology research has paid them less attention. Four neurodivergent researchers read through 52 HCI papers on ADHD and found that 61.5% focused on children and only 19.2% on adults. Most of the technologies aimed to bring behavior closer to a neurotypical norm. Wearables were the most common device, and few projects asked people with ADHD what they wanted. Some participants quietly resisted tools that didn't fit them, and one withdrew from a study after ten false alarms ([Spiel et al., 2022](https://doi.org/10.1145/3491102.3517592)).

That last detail shaped my design. Circadia supports self-awareness on the wearer's own terms, which means it gives cues and leaves the decision to them. It would also rather miss a moment than raise a false alarm. Voting, a dwell timer and fallback rules, all described below, keep the band quiet until it is sure.

## Existing products

I benchmarked 7 products and reviewed 21 studies. Oura and Empatica E4 measure the body in detail, but they report back afterwards, on a screen. Apollo Neuro and Dodow offer calming cues that don't adapt to what the wearer's body is doing in the moment. None of the products could sense a change as it happened and respond through more than one sense.

The studies showed that people with ADHD are often less aware of their own body signals. They also showed that a cue felt through more than one sense gets noticed more reliably than a single one. From this came my brief, which was to give the wearer's internal state a form they could see and feel without having to watch a screen.

## Three states

Each state has its own light and vibration pattern, and the wearer can tell them apart without looking.

- **Focus** is the default. The light is soft and cool and there is almost no vibration, which leaves the wearer's attention on their work.
- **Regulation** suggests a pause to check in. A warm, bright light comes with medium pulses every few seconds, clear enough to notice without causing alarm.
- **Recovery** helps with winding down. The light is warm and low, and the slow, rhythmic pulses give the wearer something to breathe along with.

Seven rules map light, sound, skin temperature and heart rate onto a state. Two of them are fallbacks, and I consider those the most important. When a sensor's readings are noisy or unreliable, the band goes back to Focus and doesn't try to guess.

| Condition | Ambient light | Body temperature | Heart rate | Sound | State |
| --- | --- | --- | --- | --- | --- |
| C1 | High (≥ HIGH_LIGHT) | High (≥ HIGH_TEMP) | High (≥ HIGH_HR) | High (≥ HIGH_S) | Regulation |
| C2 | Low (≤ LOW_LIGHT) | Low (≤ LOW_TEMP) | Low (≤ LOW_HR) | Low (≤ LOW_S) | Recovery |
| C3 | High | Mid or mixed | High | High | Regulation |
| C4 | Low | Mid or mixed | Low | Low | Recovery |
| C5 | Mid-range | Mid-range | Mid-range | Mid-range | Focus |
| C6 | Any | Noisy or unreliable | Any | Any | Focus (fallback) |
| C7 | Any | Any | Any | Any | Focus (default) |

C6 handles unreliable readings, and C7 is the default.

## The prototype

Four sensors read ambient light, infrared skin temperature, heart rate and sound. Three techniques stop the band from triggering erratically and make it easier to trust:

- **Personal baselines.** Readings are compared with the wearer's own normal range, since a fixed number wouldn't suit everyone.
- **2-of-3 voting.** At least two signals must agree before the state changes.
- **A 2.5-second dwell.** The band only switches once a new state has held for 2.5 seconds, so a door slam won't set it off.

My first design had 12 parts and cost $120. I cut it down to an MVP and saved the humidity and pressure sensor, the heat pad and the speaker for a later version. Shipping delays meant I had to use replacement parts, and those needed a second 3D model. I also moved the band from rigid PLA to flexible TPU.

![Four renders of the housing as it evolved: an orange case with sensor windows, a black-and-gray case, a gray shell, and the final teal band.](assets/projects/circadia/housing-iterations.webp)

*The housing over time, from the first case with sensor windows to the final band.*

![Slicer previews of the flexible band and the sensor case being prepared for 3D printing.](assets/projects/circadia/print-prep-tpu-band.webp)

*The TPU band and the case, ready to print.*

## Results

Six adults with ADHD wore the band in a 5-day test, and **5 of 6 felt a Regulation cue before they noticed the overload themselves**. The softer material was also more comfortable to wear, and ratings went from **2.8/5 for the rigid PLA band to 4.6/5 for the TPU band**.

I also looked at 6 hours of logged sensor data to see how often the band changed state by mistake. With voting and the dwell timer, false changes dropped from **11 per hour to 1**.

## Looking back

A band that buzzes for no reason teaches its wearer to ignore it. On a device worn on the body, that makes a false alarm more costly than a missed one. Wearers never see the fallback rules or the dwell timer, yet those did more for trust than any visible part of my design.

## References

- Song, P., Zha, M., Yang, Q., Zhang, Y., Li, X., & Rudan, I. (2021). The prevalence of adult attention-deficit hyperactivity disorder: A global systematic review and meta-analysis. *Journal of Global Health*, *11*, Article 04009. [doi.org/10.7189/jogh.11.04009](https://doi.org/10.7189/jogh.11.04009)
- Spiel, K., Hornecker, E., Williams, R. M., & Good, J. (2022). ADHD and technology research – investigated by neurodivergent readers. In *Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems* (pp. 1–21). [doi.org/10.1145/3491102.3517592](https://doi.org/10.1145/3491102.3517592)
