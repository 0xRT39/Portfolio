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

Every February, the nonprofit WebAIM runs an automated scan of the home pages of the top million websites. In 2026 it found detectable WCAG failures on 95.9% of them, an average of 56 errors a page, and both numbers had gone up after years of slow improvement ([WebAIM, 2026](https://webaim.org/projects/million/)). These aren't exotic failures. Low-contrast text was on 83.9% of pages, followed by images with no text alternative, form fields with no label, empty links, empty buttons and pages that don't declare their language. For the estimated 1.3 billion people, one in six of us, who live with a significant disability ([World Health Organization, 2022](https://www.who.int/publications/i/item/9789240063600)), that's the web on an ordinary day.

Five of those six live in a reusable piece of interface: a text color, an image, a form field, a link, a button. Fix it once in a shared component and every page built from that component inherits the fix. The same report carried a warning about how not to do it. Pages that used ARIA averaged 59 errors, against 42 for pages without it. WebAIM points out that those pages also tend to be more complex, so ARIA isn't the whole story, but the W3C's own guide to ARIA puts one rule first, "No ARIA is better than Bad ARIA": a role on a `div` is a promise of keyboard behavior that the browser won't supply, so the author has to build it ([W3C, 2017](https://www.w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214/)). That's why every interactive component in Prism UI follows a published ARIA Authoring Practices pattern, keyboard model included, instead of improvised roles.

Testing needed the same humility. When the UK Government Digital Service built a page with 143 deliberate accessibility failures and ran ten automated checkers against it, the best single tool found 41% of them, and 29% were missed by every tool ([Duran, 2017](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)). A 2025 study of six automated engines on 550 public-sector pages found that each checked only about a sixth of WCAG's success criteria, and even all six together covered 39% ([Fischer et al., 2025](https://doi.org/10.1007/s10209-025-01263-x)). An automated scan is a floor, not a finish line. So Prism UI runs axe-core on every story in both themes, adds keyboard tests in a real browser on top, and keeps a written screen reader checklist for the part no machine can judge.

There's also a deadline. The European Accessibility Act, adopted in 2019, has applied since 28 June 2025. It sets accessibility requirements for services provided to consumers in the EU, e-commerce and consumer banking among them ([Directive (EU) 2019/882, 2019](https://eur-lex.europa.eu/eli/dir/2019/882/oj)). A design system is the cheapest place to meet that bar: get it right in the component, and every team that uses it starts from compliant ground.

## What I did

- Built 40+ accessible components in React, TypeScript, and Tailwind CSS, documented in Storybook, with design tokens synced from Figma variables through Style Dictionary for light, dark, and high-contrast themes.
- Implemented WAI-ARIA Authoring Practices patterns with full keyboard navigation and screen reader support; automated axe-core, Jest, and Playwright tests in a GitHub Actions CI/CD pipeline **hold every release at WCAG 2.2 AA with 0 critical violations**.

## References

- *Directive (EU) 2019/882 of the European Parliament and of the Council of 17 April 2019 on the accessibility requirements for products and services*. (2019). Official Journal of the European Union, L 151, 7 June 2019, p. 70. [eur-lex.europa.eu/eli/dir/2019/882/oj](https://eur-lex.europa.eu/eli/dir/2019/882/oj)
- Duran, M. (2017, February 24). What we found when we tested tools on the world's least-accessible webpage. *Accessibility in government*, Government Digital Service blog. [accessibility.blog.gov.uk](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)
- Fischer, T., Lundell, B., & Gamalielsson, J. (2025). Coverage of web accessibility guidelines provided by automated checking tools. *Universal Access in the Information Society*, *24*(4), 3615–3637. [doi.org/10.1007/s10209-025-01263-x](https://doi.org/10.1007/s10209-025-01263-x)
- W3C. (2017, December 14). *WAI-ARIA authoring practices 1.1* (W3C Working Group Note). [w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214](https://www.w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214/)
- WebAIM. (2026, March 30). *The WebAIM Million: The 2026 report on the accessibility of the top 1,000,000 home pages*. [webaim.org/projects/million](https://webaim.org/projects/million/)
- World Health Organization. (2022). *Global report on health equity for persons with disabilities*. [who.int](https://www.who.int/publications/i/item/9789240063600)
