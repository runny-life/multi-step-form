# Frontend Mentor - Multi-step form solution

This is a solution to
the [Multi-step form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/multistep-form-YVAnSdqQBJ).
Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete each step of the sequence
- Go back to a previous step to update their selections
- See a summary of their selections on the final step and confirm their order
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Receive form validation messages if:
  - A field has been missed
  - The email address is not formatted correctly
  - A step is submitted, but no selection has been made

### Screenshot

![Screenshot multi step form ](./screenshot.png)

### Links

- Solution URL: [GitHub Repo](https://github.com/runny-life/multi-step-form)
- Live Site URL: [GitHub Pages](https://runny-life.github.io/multi-step-form/)

## My process

### Built with

- Semantic HTML5 markup with accessible form controls (`fieldset`, `legend`, native radio buttons and checkboxes,
  `aria-*` attributes)
- [React](https://react.dev/) - JS library (`useReducer` for form state)
- [Vite](https://vite.dev/) - build tool
- SCSS modules with a mobile-first workflow
- Flexbox and CSS Grid
- [Vitest](https://vitest.dev/) - unit tests for the reducer and helper functions
- ESLint, Prettier, Husky and lint-staged - code quality and pre-commit checks
- Conventional Commits

### What I learned

**Managing form state with `useReducer`.** All the form data lives in one place, and components only describe what
happened by dispatching actions. The reducer is a pure function, which made it easy to cover with tests.

```js
case
ACTIONS.TOGGLE_ADDON
:
{
  const isSelected = state.addonIds.includes(action.addonId);
  return {
    ...state,
    addonIds: isSelected
      ? state.addonIds.filter((id) => id !== action.addonId)
      : [...state.addonIds, action.addonId],
  };
}
```

**Not storing derived values.** The state keeps only `planId`, `addonIds` and `billing`. Prices and the total are
calculated from them with a pure `calculateTotal` function, so they can never get out of sync.

**Accessible custom controls.** Plan cards and add-ons are real radio buttons and checkboxes, visually hidden and styled
through their parent `label`. Keyboard navigation and screen reader support come from the browser, and the selected and
focus states are drawn with `:has()`.

```scss
.card {
  &:has(.input:checked) {
    border-color: $color-purple-600;
    background: $color-blue-50;
  }

  &:has(.input:focus-visible) {
    outline: 2px solid $color-purple-600;
    outline-offset: 2px;
  }
}
```

**Form validation and focus management.** Errors are linked to inputs with `aria-invalid` and `aria-describedby`, focus
moves to the first invalid field, and after each step change it moves to the step title.

**Tooling and workflow.** I set up Prettier, Husky and lint-staged, organized SCSS with `@use` (variables and mixins
injected through Vite), and kept a clean history with small Conventional Commits.

### Continued development

- Component tests with React Testing Library
- Saving the form state in `sessionStorage` so a page reload does not lose the data
- Trying TypeScript on a similar project

### Useful resources

- [useReducer - React docs](https://react.dev/reference/react/useReducer) - helped me understand how reducers and
  actions fit together.
- [:has() - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:has) - the selector I used to style selected cards
  without extra classes.
- [@use - Sass documentation](https://sass-lang.com/documentation/at-rules/use/) - for organizing variables and mixins
  the modern way.
- [Conventional Commits](https://www.conventionalcommits.org/) - a simple convention for readable commit history.
- [Vitest](https://vitest.dev/) - testing setup that works directly with the Vite config.

### AI Collaboration

I built this project step by step with Claude acting as a mentor. It proposed the architecture, explained the reasoning
behind each decision (for example how `useReducer` works) and gave code examples. I set up the project and tooling,
applied and ran the code, debugged errors (a missing `$` in a price format caught by a unit test, a missing `price`
field in the add-ons data), checked the result against the design and made the commits.

What worked well: detailed explanations, a clear order of small steps and tests that catch mistakes early. What didn't:
the AI could not see the design files, so I had to verify sizes, colors and spacing against the design myself.

## Author

- GitHub - [@runny-life](https://github.com/runny-life)
- Frontend Mentor - [@runny-life](https://www.frontendmentor.io/profile/runny-life)
