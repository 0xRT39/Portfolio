---
title: Prism UI
subtitle: Accessible React Component Library & Design System
summary: Design system of 51 accessible React and TypeScript components, with design tokens from Figma and a release gate that holds every version at WCAG 2.2 AA.
start: 2026-08
end: 2026-11
order: 1
tags: [UX engineering, Accessibility]
skills: User Interface (UI) design | Interaction design (IxD) | Design systems | Design tokens | Component libraries | Design principles and guidelines | HTML5 | CSS3 | JavaScript (ES6+) | TypeScript | React | Tailwind CSS | Storybook | Component-driven development | Design tokens (Style Dictionary) | Responsive web development | WAI-ARIA | Git/GitHub | npm | Unit and end-to-end testing (Jest, Playwright) | CI/CD (GitHub Actions) | Figma Plugin API | Web Content Accessibility Guidelines (WCAG) 2.2 AA | Color contrast | Screen readers (VoiceOver, NVDA, JAWS) | Keyboard navigation | Automated accessibility testing (axe-core) | Inclusive design | Figma (Dev Mode, variables, Auto Layout) | axe DevTools | GitHub
# Figures: all from the library's own checks, run on commit c09c9f2 (51 components, 58 stories, 116 color pairings,
#   45 unit tests, 116 axe scans, 8 keyboard tests, 25 KB of JavaScript and 7 KB of CSS after gzip). The pictures are
#   rendered from the real components. The people and email addresses in them are made up.
---

Accessibility problems are often built once and then copied from page to page. A shared library can work the other way around. Prism UI has 51 React and TypeScript components that are accessible before anyone has to think about it. I took it from color tokens in Figma to a tested package with its own documentation. Every control works from the keyboard, both themes meet the same contrast rules, and **a new version can't be released until it passes 116 accessibility scans with zero violations.**

| When | Tools |
| --- | --- |
| Aug–Nov 2026 | Figma, React, TypeScript, Tailwind CSS, Style Dictionary, Storybook, Jest, Playwright, axe-core |

![The same screen of Prism UI components twice, in the light theme and in the dark one: an invite form with a text field, a select and three buttons; switches, a checkbox and radio buttons; a meter, a progress bar and a slider; a success message; and a table of members that can be sorted.](assets/projects/prism-ui/components-light-dark.webp)

*The same components in both themes. Only the tokens change between the halves.*

## The problem

Between 2019 and 2025, I audited more than 50 publishing templates, a customer support portal and several client sites against WCAG. The findings started to repeat themselves. There would be a field with no label, gray text too faint to read, or a dialog that loses your place on the page when it closes. After being fixed on one screen, they came back on the next, because each new screen started with its own version of the same field, button and dialog.

An audit repairs a page, while a component can repair every page that uses it. With that in mind, I set myself these goals:

- **Accessible by default.** People who have never read the ARIA spec should still end up with a dialog that works.
- **One source for every value.** Changing a color in Figma should be enough to change it everywhere.
- **Proof in the build.** "Meets WCAG 2.2 AA" should be something a build can fail on.

## Accessibility today

Every February, the nonprofit WebAIM runs an automated scan of the home pages of the top million websites. The 2026 scan found detectable WCAG failures on 95.9% of them, an average of 56 errors a page. Both numbers had gone up after years of slow improvement ([WebAIM, 2026](https://webaim.org/projects/million/)). Most of the failures were basic ones. Low-contrast text was on 83.9% of pages, followed by images with no text alternative, form fields with no label, empty links, empty buttons and pages that don't declare their language. An estimated 1.3 billion people, one in six of us, live with a significant disability ([World Health Organization, 2022](https://www.who.int/publications/i/item/9789240063600)). For them, this is the web on an ordinary day.

Five of those six failures live in a reusable piece of interface, namely a text color, an image, a form field, a link or a button. Once a shared component is fixed, every page built from it inherits the fix. The report also contains a warning. Pages that used ARIA averaged 59 errors, against 42 for pages without it. They tend to be more complex as well, as WebAIM points out, and ARIA isn't the whole story. Even so, the W3C's own guide to ARIA puts one rule first, "No ARIA is better than Bad ARIA". A role on a `div` promises keyboard behavior that the browser won't supply, and the author has to build it ([W3C, 2017](https://www.w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214/)). Prism UI therefore starts from native elements. Its custom widgets follow the published ARIA Authoring Practices patterns, keyboard model included.

Automated testing only goes so far. The UK Government Digital Service built a page with 143 deliberate accessibility failures and ran ten automated checkers against it. The best single tool found 41% of them, and 29% were missed by every tool ([Duran, 2017](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)). In a 2025 study of six automated engines on 550 public-sector pages, each engine checked only about a sixth of WCAG's success criteria, and even all six together covered 39% ([Fischer et al., 2025](https://doi.org/10.1007/s10209-025-01263-x)). I run axe-core on every story in both themes and add keyboard tests in a real browser. A written screen reader checklist covers the part that no machine can judge.

There is a legal side to this too. The European Accessibility Act was adopted in 2019 and has applied since 28 June 2025. It sets accessibility requirements for services provided to consumers in the EU, e-commerce and consumer banking among them ([Directive (EU) 2019/882, 2019](https://eur-lex.europa.eu/eli/dir/2019/882/oj)). Meeting those requirements costs least in a design system, because every team that uses it then starts from components that already comply.

## Design rules

I wrote down five rules before building anything. They settle questions I would otherwise have had to answer 51 times.

![Five small examples side by side: a Role select, a square button with a plus icon and an "Add member" tooltip, an email field with a red border, an error icon and the message "Add the part after the @.", a Save button with a dark focus ring around it, and four color swatches named accent, border-strong, danger and success.](assets/projects/prism-ui/five-rules.webp)

1. **Native first:** Use a real select, button or checkbox wherever the browser has one.
2. **Name everything:** An icon button without a label doesn't compile.
3. **Never color alone:** Errors get an icon and a sentence as well as red.
4. **Visible focus:** Every control has the same 2 px ring.
5. **Tokens only:** Tailwind's own colors are switched off.

*The smallest component that shows each rule.*

The second and fifth rules are enforced by the code. A missing label is a TypeScript error, and it shows up while you type. A class like `bg-blue-500` produces nothing at all, because the only colors that exist are Prism's.

## Components

The library is divided into eight families. I left out date pickers, rich text editors and charts on purpose. Each is a project of its own, and a weak one would undo the promise the others make.

| Family | Count | Components |
| --- | --- | --- |
| Forms | 14 | Field, TextField, TextArea, SearchField, PasswordField, NumberField, Checkbox, CheckboxGroup, RadioGroup, Switch, Select, Listbox, Combobox, Slider |
| Foundations | 7 | Heading, Text, Stack, Separator, Kbd, SkipLink, VisuallyHidden |
| Actions | 6 | Button, IconButton, ToggleButton, Link, Toolbar, CopyButton |
| Navigation | 6 | Tabs, Menu, Accordion, Disclosure, Breadcrumbs, Pagination |
| Feedback | 6 | Alert, Toast, Progress, Meter, Spinner, Skeleton |
| Overlays | 5 | Dialog, AlertDialog, Drawer, Popover, Tooltip |
| Data display | 5 | Table, Card, Badge, TagGroup, Avatar |
| Theme | 2 | ThemeProvider, ThemeToggle |

A good component should ask very little of the person using it. This is a complete dialog:

```tsx
<Dialog
  trigger={<Button variant="primary">Invite</Button>}
  title="Invite people"
  description="They'll get an email with a link."
  footer={<Button variant="primary">Send</Button>}
>
  <TextField label="Email address" type="email" />
</Dialog>
```

The label is tied to its field and the title names the dialog. Focus moves in when it opens and goes back to Invite when it closes. Escape works, and the page behind can't be reached until you're done. Developers don't have to write or remember any of this.

## From Figma to code

Every color, size and space starts as one of 179 Figma variables. There are 53 raw values, such as `gray/900`, which I hid from Figma's pickers to stop anyone from choosing one by accident. The rest are named for their job, with 43 color roles in light, the same 43 in dark, and 40 sizes. A designer picks a job, such as `accent` or `danger-text`, and the theme decides the color.

I wrote a small Figma plugin that exports the variables as JSON. From that file, Style Dictionary builds CSS variables, a Tailwind theme and TypeScript. When a color changes in Figma, an export and a build update all of them.

### Color tokens

![Four steps joined by arrows: a Figma variable called accent, gray/900 in light and gray/100 in dark; the same variable as JSON; the CSS variable --prism-color-accent, #171717 by default and #f4f4f4 in the dark theme; and a Save changes button, near-black on white and near-white on black.](assets/projects/prism-ui/token-path.webp)

1. **Figma:** The variable is named for its job and has a value for each theme.
2. **JSON:** The plugin exports it in the shared format for design tokens.
3. **CSS:** Style Dictionary builds it, and Tailwind and TypeScript get the same values.
4. **Component:** The button asks for the accent without knowing which theme it's in.

*How the accent color gets from a variable in Figma to a button in both themes.*

### Color choices

The accent is near-black in the light theme and near-white in the dark one, and the grays have no tint. This keeps color free to mean something. When nothing else on the screen is red, amber, green or blue, those colors can only be an error, a warning, a success or a note. It also leaves room for a product's own brand. Swap the accent before running the contrast check, and you know right away whether the new color works.

### Contrast checks

A color can only be accessible against another one. Hence I listed every pairing the components use, 58 in each theme, and made the build measure them all. Text must reach 4.5:1. Input edges, focus rings and filled controls must reach 3:1. If one token moves and a single pairing drops below its line, the build stops and names it.

![A chart of contrast ratios in two halves, light and dark. Each number is drawn in the pairing it measures: text, muted text, hint text, input edges, focus rings and selected controls on five surfaces, then buttons and the error, success, warning and info colors. In light the numbers run from 4.3 to 17.9, and in dark from 3.7 to 18.0.](assets/projects/prism-ui/contrast-pairings.webp)

- **Light:** The lowest text pairing is 4.7:1, and the lowest input edge 4.3:1.
- **Dark:** The lowest text pairing is 6.4:1, and the lowest input edge 3.7:1.

*All 116 pairings. The numbers are drawn in the colors they measure and rounded down.*

## Keyboard support

Native elements already know their keys. Select is a real `<select>`, radio buttons are real radio buttons, and I only changed how they look. For a menu, tabs or a list you can filter, the browser has nothing to offer, and those components follow the published ARIA pattern. In all, 26 of the 51 follow a named pattern, and 36 come with a written keyboard map.

| Component | Getting in | Moving around | Choosing and leaving |
| --- | --- | --- | --- |
| Combobox | Tab, then type | Up and Down go through the matches | Enter picks. Escape closes the list, then clears the text |
| Menu | Enter, Space or Down on its button | Up, Down, Home and End, or type a letter | Enter or Space runs the item. Escape goes back to the button |
| Tabs | Tab lands on the selected tab | Left and Right, Home and End | The panel follows the tab, and Tab moves into it |
| Slider | Tab | Arrows move one step, Page Up and Page Down a tenth | Home and End jump to the ends |
| Dialog | Focus moves in as it opens | Tab cycles through its controls | Escape closes it and focus goes back |
| Toolbar | Tab lands on the last control you used | Left and Right, Home and End | The whole bar is one stop, and Tab moves on |
| Toast | F6, from anywhere on the page | Tab reaches its buttons | It doesn't time out while you're in it |

People who work by keyboard already know these keys, and I kept to what they've learned.

### Combobox example

![Four steps of the Country combobox. First, an empty field with a focus ring. Second, "un" typed and a list of four matches: Hungary, Tunisia, United Kingdom and United States. Third, United Kingdom highlighted in the list. Fourth, the list closed and United Kingdom in the field.](assets/projects/prism-ui/combobox-keyboard.webp)

1. **Tab:** Focus lands on the field, and the list stays out of the way.
2. **Type "un":** Four matches show up. The count is announced once you pause.
3. **Down, three times:** The highlight moves while focus stays in the field, and you can keep typing.
4. **Enter:** The choice fills the field and the list closes.

*Finding a country with the keyboard. If you leave text that matches nothing, your last choice comes back.*

### Focus handling

After you close a dialog, you should be exactly where you started. Too many dialogs drop keyboard users back at the top of the page.

![Three moments of a Members page. First, the Invite button has the focus ring. Second, an "Invite people" dialog is open over the dimmed page, and the ring is on its email field. Third, the dialog is gone and the ring is back on Invite.](assets/projects/prism-ui/dialog-focus.webp)

1. **Before:** Focus is on Invite, and Enter opens the dialog.
2. **Open:** Focus starts in the email field. Tab stays inside the dialog.
3. **After Escape:** Focus is back on Invite.

*While the dialog is open, the mouse, the keyboard and screen readers can't reach the page behind it.*

An alert dialog is stricter and starts on Cancel. Pressing Enter out of habit can't delete anything.

## Documentation for testing

Storybook shows the components in 58 live examples. Every example has a light and dark switch and shows the result of its own accessibility scan. The keyboard maps come from a single file that feeds both Storybook and the written docs, which keeps the two from drifting apart. A separate checklist says what each component should sound like. For the Combobox, that is "Country, combo box, collapsed, editable", then "4 matches" after a pause.

![Storybook with the open AlertDialog example. The sidebar lists the component groups. The dialog asks "Discard changes?" with Cancel and Discard buttons. The accessibility panel below it shows 0 violations, 16 passes and 0 inconclusive.](assets/projects/prism-ui/storybook.webp)

*The alert dialog in Storybook. The panel at the bottom scans whatever is on the screen, and here it shows 16 rules passed and 0 violations.*

## Release checks

Guidelines get skipped when a deadline is close. I moved the standard into the release process, where two sets of checks run side by side in GitHub Actions. One works on the code and the other in a real browser. Only when every check has passed does the step that publishes to npm start.

![The release gate, left to right. A git push starts two boxes of checks at once: 116 color pairings, types, lint with jsx-a11y, 45 unit tests and the package build in one, and 58 Storybook stories, 58 axe scans in light, 58 in dark and 8 keyboard tests in the other. Both lead to the npm release and the Storybook site.](assets/projects/prism-ui/release-gate.webp "columns - 1.8 1.8 -")

- **On the code:** Colors, types, lint, behavior and the build.
- **In a real browser:** All stories are scanned in both themes, and the hardest ones are driven by keyboard.

*If one check fails anywhere, neither the package nor the documentation goes out.*

| Check | What it catches | Coverage |
| --- | --- | --- |
| Token contrast | A color pairing below 4.5:1 for text, or 3:1 for edges, focus and fills | 116 pairings |
| Types and lint | A missing label, an ARIA role that doesn't exist, a click handler on a plain `div` | Every file |
| Unit tests | Broken keyboard behavior, lost focus, wrong ARIA states | 45 tests |
| axe-core in Chrome | WCAG 2.0 to 2.2 failures, levels A and AA, in the finished page | 58 stories in 2 themes |
| Keyboard tests in Chrome | A missing focus ring, a leaky dialog, a page that scrolls sideways at 320 px | 8 tests |

### Testing the test

A scan that always passes proves very little until you've seen it fail. I planted two mistakes in the examples, an image without alternative text and a paragraph in pale gray. When I ran the scan, it caught both.

### Bugs found

- **Focus vanished when a dialog closed.** The page behind was still switched off at the moment focus tried to return to it. I fixed this by swapping the order of two lines.
- **The menu sometimes opened without focus.** It appeared a moment later than the code that moves focus into it. Both now happen in the same step.
- **The settings page scrolled sideways at 320 px.** WCAG uses that width to stand in for 400% zoom. The header now wraps, and the tabs scroll in a row of their own.
- **Every select looked locked.** Browsers count a `<select>` as read-only, and it had picked up the gray I meant for read-only text fields.

## Putting it all together

Components can pass one by one and still fail as a page. To test for that, the library includes a full account settings page, which goes through the same checks as everything else.

![The account settings page at two widths. At 800 pixels, the header, theme switch and account menu share one row above the Profile, Notifications and Danger zone tabs and a form with name, email and language. At 320 pixels, the header wraps, the tab row scrolls, and the form fills the width.](assets/projects/prism-ui/settings-page.webp "columns 680 276")

- **At 800 px:** The menu, breadcrumbs, badge, tabs, avatar, fields and buttons are all from the library.
- **At 320 px:** This is the view at 400% zoom. Only the tab row scrolls sideways.

*One page at two widths, built from the library's components.*

## Results

The library now has **51 accessible components in 8 families**. I wrote them from scratch in React, TypeScript and Tailwind CSS, with no other component library underneath. All of it comes to **25 KB of JavaScript and 7 KB of CSS, compressed**.

The 58 stories went through **116 accessibility scans, in light and in dark, with 0 violations** against WCAG 2.0 to 2.2 at levels A and AA. **116 color pairings are measured on every build**, and no text is below 4.7:1. Another **45 unit tests and 8 keyboard tests** cover focus, arrow keys, Escape and 320 px reflow. Because **179 Figma variables feed CSS, Tailwind and TypeScript**, a color only has to be changed in one place.

## What's next

Zero violations doesn't mean that everything works. None of my checks look at Windows high contrast mode. When I turned it on, the switch had lost its thumb and the checkbox its tick, and 116 clean scans hadn't noticed. That fix comes first, along with a check so it stays fixed.

I also have to go through the full screen reader checklist with NVDA and VoiceOver, which is about an hour's work. Then I want to watch people who use a screen reader every day work through the settings page, because a component can announce all the right words and still be tiring to use. The browser tests only run in Chrome so far, and Safari and Firefox are on the list.

Building an accessible component is the easy half. The harder half is keeping it accessible through the next fifty changes, and I built the release checks for that.

## References

- *Directive (EU) 2019/882 of the European Parliament and of the Council of 17 April 2019 on the accessibility requirements for products and services*. (2019). Official Journal of the European Union, L 151, 7 June 2019, p. 70. [eur-lex.europa.eu/eli/dir/2019/882/oj](https://eur-lex.europa.eu/eli/dir/2019/882/oj)
- Duran, M. (2017, February 24). What we found when we tested tools on the world's least-accessible webpage. *Accessibility in government*, Government Digital Service blog. [accessibility.blog.gov.uk](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)
- Fischer, T., Lundell, B., & Gamalielsson, J. (2025). Coverage of web accessibility guidelines provided by automated checking tools. *Universal Access in the Information Society*, *24*(4), 3615–3637. [doi.org/10.1007/s10209-025-01263-x](https://doi.org/10.1007/s10209-025-01263-x)
- W3C. (2017, December 14). *WAI-ARIA authoring practices 1.1* (W3C Working Group Note). [w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214](https://www.w3.org/TR/2017/NOTE-wai-aria-practices-1.1-20171214/)
- WebAIM. (2026, March 30). *The WebAIM Million: The 2026 report on the accessibility of the top 1,000,000 home pages*. [webaim.org/projects/million](https://webaim.org/projects/million/)
- World Health Organization. (2022). *Global report on health equity for persons with disabilities*. [who.int](https://www.who.int/publications/i/item/9789240063600)
