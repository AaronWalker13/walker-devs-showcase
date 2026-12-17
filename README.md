# Walker Devs — Interactive Portfolio Showcase

I built a portfolio for small businesses deciding what kind of website to commission. This repository shares two parts of that work: the design system and the logic behind a four-question website recommendation quiz.

## Reading the code

| File | What to look for |
| --- | --- |
| [website-quiz.js](website-quiz.js) | Question data, recommendation rules, and how the interface handles each answer |
| [styles.css](styles.css) | Color and type choices, responsive layouts, focus states, and motion preferences |

These are source excerpts. The full site's HTML, images, contact page, and production configuration are outside this repository. The quiz expects the portfolio's markup and has a relative link to its inquiry page.

## Why I built a quiz

A client might know they want to update staff bios without calling a developer. They might also need a quote calculator with their own pricing rules. Those two requirements point in different directions.

I designed the quiz around four decisions: what visitors need to do, who will edit the site, how often the content changes, and which launch priority matters most.

For a team that needs both self-service editing and a specialized calculator, the quiz recommends WordPress with custom code. The dashboard handles everyday edits, and the calculator gets purpose-built logic. If the requirements are still unclear, the quiz can suggest a prototype first.

## Development decisions

- **Separate the rules from the interface.** The `recommend` function takes four answers and returns a recommendation and explanation. The `render` function handles the current question, progress, and controls.
- **Make it easy to reconsider.** Visitors can go back, see their earlier selection, and change their answer. Restarting clears the choices. Answers stay in memory.
- **Use the map to show progress.** Cyan waypoints connect the site's project timeline and the quiz. A text counter keeps the current step clear without relying on color or animation.
- **Design for keyboards and phones.** Native buttons, focus management, responsive grids, and reduced-motion styles support different ways of using the site.
- **Keep the stack small.** I used semantic HTML, CSS, SVG, and vanilla JavaScript. The original site uses responsive WebP images and reserves space for images during loading.

## Verification

I exercised all 256 answer combinations in a local browser harness. I also checked keyboard navigation, changing answers, restarting, and responsive layouts in the full portfolio. The isolated quiz made no network requests while calculating results.

## Author

Walker Devs · Full-Stack Web Developer
