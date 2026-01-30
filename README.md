## Accessible React UI Component Library & UI Toolkit

This project is a **React + TypeScript** frontend that showcases a small, reusable, and accessible component library built to align with **WCAG 2.1** guidelines. It focuses on keyboard navigation, semantic HTML, and correct ARIA usage for common interactive patterns.

### Tech stack

- **React + TypeScript + Vite** for a fast, modern frontend DX
- **Custom components** with semantic HTML and ARIA roles/states
- **`@axe-core/react`** configured in development to surface accessibility issues in the browser console

### Implemented components

- **`Button`**: Primary/secondary/ghost variants, sizes, loading state with `aria-busy`, keyboard and focus styles.
- **`TextField`**: Labeled text input with `aria-required`, `aria-invalid`, helper/error text wired via `aria-describedby`.
- **`Checkbox`**: Properly labeled checkbox, keyboard accessible with visible focus.
- **`Dropdown`**: Custom select built as a listbox pattern with `role="listbox"` / `role="option"`, arrow key navigation, Enter/Space selection, and Escape to close.
- **`Modal`**: Dialog with `role="dialog"`, `aria-modal`, focus trapping, Escape to close, and return of focus to the opener.

You can explore all of these in the main demo page rendered in `App.tsx`.

### Running the project

```bash
cd "Accessible React UI Component Library & UI Toolkit /accessible-ui-toolkit"
npm install        # already run once, but safe
npm run dev       # start dev server
```

Then open the printed local URL in your browser. Use **keyboard-only navigation** (Tab/Shift+Tab, Enter/Space, arrow keys, Escape) to verify behavior.

### Accessibility practices used

- **Keyboard support** for all interactive controls (buttons, form fields, dropdown, modal).
- **Meaningful labels** via `<label>` + `htmlFor` and `aria-labelledby`.
- **State exposure** via `aria-expanded`, `aria-selected`, `aria-invalid`, `aria-busy`, and `role="alert"` for error messages.
- **Focus management** in the modal (trap within dialog, restore focus on close) and listbox.
- **Reduced motion friendly** visuals and high-contrast defaults in the CSS.

During development, `@axe-core/react` runs automatically (in `src/main.tsx`) and logs accessibility violations to the console so you can iteratively improve the components.

### Extending the toolkit

Ideas for further work:

- Add more patterns (tabs, toast notifications, tooltips, progress indicators).
- Extract components into a separate npm package for reuse across apps.
- Add automated tests (e.g., Jest + Testing Library + `jest-axe`) to continuously enforce accessibility rules.

