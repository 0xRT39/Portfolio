---
title: Wheelchair Access Interface Prototype
summary: Multimodal control interface for wheelchair users with lower-body impairments.
start: 2023-01
end: 2023-03
order: 11
tags: [Accessibility, Product design]
skills: User research | UX research | Usability testing (moderated and unmoderated) | User-centered design (UCD) | Low- and high-fidelity prototyping | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Screen readers (VoiceOver, NVDA, JAWS) | Inclusive design | Framer
---

## The research behind it

Mobility disability is the second most common type of disability among US adults: in 2022, 12.2% reported serious difficulty walking or climbing stairs ([Centers for Disease Control and Prevention, n.d.](https://www.cdc.gov/places/measure-definitions/disability/)). Worldwide, the WHO estimates that about 80 million people, 1% of the world's population, need a wheelchair ([World Health Organization, 2023](https://www.who.int/news/item/05-06-2023-who-releases-new-wheelchair-provision-guidelines)). For many of them, the interface on a phone or a chair controller decides how much else they can reach.

Accessibility research suggests where to start. Jacob Wobbrock and his colleagues call it ability-based design: focus on what people can do rather than on disability, and when performance is poor, change the system rather than ask the person to adapt ([Wobbrock et al., 2011](https://doi.org/10.1145/1952383.1952384)). In practice that means more than one way in. Switch, voice and touch draw on different abilities, so the same controls have to work with all three.

The thresholds came from the Web Content Accessibility Guidelines' enhanced (AAA) criteria rather than the usual AA minimums: text contrast of at least 7:1 ([W3C Web Accessibility Initiative, n.d.-a](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)), and pointer targets of at least 44 by 44 CSS pixels, a size that helps people with hand tremors or limited dexterity ([W3C Web Accessibility Initiative, n.d.-b](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)).

## What I did

- Co-designed with 12 wheelchair users; built switch-, voice-, and touch-operable controls exceeding WCAG 2.1 AA (7:1 contrast, 44 px targets), **lowering task time by 38%**.
- Validated through VoiceOver and switch-control usability testing, **raising task success from 64% to 96%**.

## References

- Centers for Disease Control and Prevention. (n.d.). *Disability* (PLACES measure definitions). [cdc.gov/places/measure-definitions/disability](https://www.cdc.gov/places/measure-definitions/disability/)
- W3C Web Accessibility Initiative. (n.d.-a). Understanding Success Criterion 1.4.6: Contrast (Enhanced). In *Understanding WCAG 2.2*. [w3.org/WAI/WCAG22/Understanding/contrast-enhanced](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)
- W3C Web Accessibility Initiative. (n.d.-b). Understanding Success Criterion 2.5.5: Target Size (Enhanced). In *Understanding WCAG 2.2*. [w3.org/WAI/WCAG22/Understanding/target-size-enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
- Wobbrock, J. O., Kane, S. K., Gajos, K. Z., Harada, S., & Froehlich, J. (2011). Ability-based design: Concept, principles and examples. *ACM Transactions on Accessible Computing*, *3*(3), 1–27. [doi.org/10.1145/1952383.1952384](https://doi.org/10.1145/1952383.1952384)
- World Health Organization. (2023, June 5). *WHO releases new Wheelchair provision guidelines*. [who.int](https://www.who.int/news/item/05-06-2023-who-releases-new-wheelchair-provision-guidelines)
