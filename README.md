# KeyCheck — Password Strength Checker

A privacy-first password strength evaluation web application built with React, TypeScript, and Vite. KeyCheck analyzes password complexity locally in the browser without sending any user input over the network.

## Features

- **Privacy-First Evaluation:** All password checks run 100% client-side in your browser.
- **Real-Time Strength Feedback:** Instant validation against length, character variety, and common password rules.
- **Modular Rule Engine:** Cleanly separated password validation logic (`src/lib/passwordRules.ts`) with unit test coverage.
- **Responsive UI:** Fast, lightweight interface built with React and TypeScript.

## Tech Stack

- **Frontend:** React, TypeScript
- **Build Tool:** Vite
- **Testing:** Vitest
- **Deployment:** Vercel

## Project Structure

```text
├── src/
│   ├── components/          # UI components
│   ├── lib/
│   │   ├── passwordRules.ts       # Core password validation rules
│   │   └── passwordRules.test.ts  # Unit tests for validation logic
│   ├── test/
│   │   └── setup.ts         # Vitest test configuration
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── styles.css           # Global styles
├── index.html
├── package.json
└── vite.config.ts