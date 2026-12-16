---
title: Prism UI
subtitle: Accessible React Component Library & Design System
summary: Open-source design system pairing a Figma library with a production React and TypeScript component library.
start: 2026-08
end: 2026-11
order: 1
tags: [UX engineering, Accessibility]
skills: Design systems | Design tokens | Component libraries | CSS3 | JavaScript (ES6+) | TypeScript | React | Tailwind CSS | Storybook | Component-driven development | Design tokens (Style Dictionary) | WAI-ARIA | Git/GitHub | Unit and end-to-end testing (Jest, Playwright) | CI/CD (GitHub Actions) | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Screen readers (VoiceOver, NVDA, JAWS) | Keyboard navigation | Inclusive design | Figma (Dev Mode, variables, Auto Layout) | axe DevTools | GitHub | npm | Lighthouse | VS Code
---

## The research behind it

Every February, the nonprofit WebAIM runs an automated scan of the home pages of the top million websites. In 2026 it found detectable WCAG failures on 95.9% of them, an average of 56 errors a page, and both numbers had gone up after years of slow improvement ([WebAIM, 2026](https://webaim.org/projects/million/)). These aren't exotic failures. Low-contrast text was on 83.9% of pages, followed by images with no text alternative, form fields with no label, empty links, empty buttons and pages that don't declare their language. For the estimated 1.3 billion people, one in six of us, who live with a significant disability ([World Health Organization, 2026](https://www.who.int/news-room/fact-sheets/detail/disability-and-health)), that's the web on an ordinary day.

Five of those six live in a reusable piece of interface: a text color, an image, a form field, a link, a button. Fix it once in a shared component and every page built from that component inherits the fix. The same report carried a warning about how not to do it. Pages that used ARIA averaged 59 errors, against 42 for pages without it. WebAIM points out that those pages also tend to be more complex, so ARIA isn't the whole story, but the W3C's own guide opens with the rule "No ARIA is better than bad ARIA": a role on a `div` promises keyboard behavior that the browser won't supply, so the author has to build it ([W3C Web Accessibility Initiative, n.d.](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/)). That's why every interactive component in Prism UI follows a published ARIA Authoring Practices pattern, keyboard model included, instead of improvised roles.

Testing needed the same humility. When the UK Government Digital Service built a page with 143 deliberate accessibility failures and ran ten automated checkers against it, the best single tool found 41% of them, and 29% were missed by every tool ([Duran, 2017](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)). A 2025 study of six automated engines on 550 public-sector pages found that each checked only about a sixth of WCAG's success criteria, and even all six together covered 39% ([Fischer et al., 2025](https://doi.org/10.1007/s10209-025-01263-x)). An automated scan is a floor, not a finish line. So Prism UI runs axe-core on every story in both themes, adds keyboard tests in a real browser on top, and keeps a written screen reader checklist for the part no machine can judge.

There's also a deadline. The European Accessibility Act has applied since 28 June 2025, setting accessibility requirements for e-commerce, banking and other services sold to people in the EU ([Council of the European Union, n.d.](https://www.consilium.europa.eu/en/policies/accessibility-goods-services/)). A design system is the cheapest place to meet that bar: get it right in the component, and every team that uses it starts from compliant ground.

## What I did

- Built 40+ accessible components in React, TypeScript, and Tailwind CSS, documented in Storybook, with design tokens synced from Figma variables through Style Dictionary for light, dark, and high-contrast themes.
- Implemented WAI-ARIA Authoring Practices patterns with full keyboard navigation and screen reader support; automated axe-core, Jest, and Playwright tests in a GitHub Actions CI/CD pipeline **hold every release at WCAG 2.2 AA with 0 critical violations**.

## References

- Council of the European Union. (n.d.). *Accessibility of products and services: The European accessibility act*. [consilium.europa.eu/en/policies/accessibility-goods-services](https://www.consilium.europa.eu/en/policies/accessibility-goods-services/)
- Duran, M. (2017, February 24). What we found when we tested tools on the world's least-accessible webpage. *Accessibility in government*, Government Digital Service blog. [accessibility.blog.gov.uk](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)
- Fischer, T., Lundell, B., & Gamalielsson, J. (2025). Coverage of web accessibility guidelines provided by automated checking tools. *Universal Access in the Information Society*, *24*(4), 3615–3637. [doi.org/10.1007/s10209-025-01263-x](https://doi.org/10.1007/s10209-025-01263-x)
- W3C Web Accessibility Initiative. (n.d.). Read me first. In *ARIA Authoring Practices Guide*. [w3.org/WAI/ARIA/apg/practices/read-me-first](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/)
- WebAIM. (2026). *The WebAIM Million: The 2026 report on the accessibility of the top 1,000,000 home pages*. [webaim.org/projects/million](https://webaim.org/projects/million/)
- World Health Organization. (2026, December 1). *Disability* [Fact sheet]. [who.int](https://www.who.int/news-room/fact-sheets/detail/disability-and-health)
