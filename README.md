# Investment Calculator

A responsive investment calculator built with React, Vite, and Tailwind CSS. Enter an initial investment, yearly contribution, expected annual return, and investment duration to see a year-by-year projection update immediately.

**Live site:** [investment.arfadaei.ir](https://investment.arfadaei.ir)

## Features

- Controlled numeric inputs with live recalculation
- Annual compound-growth projections
- Year-by-year investment value and interest breakdown
- Total interest and invested-capital calculations
- USD currency formatting through the browser's `Intl.NumberFormat` API
- Responsive form and scrollable results table
- Custom Tailwind theme colors, breakpoints, and Poppins typography

## How the calculation works

For each year, the calculator:

1. Calculates interest from the value at the start of the year.
2. Adds that interest and the annual contribution to the investment value.
3. Records the end-of-year value for the results table.

In simplified form:

```text
yearly interest = current value × (expected return / 100)
end-of-year value = current value + yearly interest + annual investment
```

The table also derives cumulative interest and total invested capital for every year. Results are estimates and do not account for taxes, fees, inflation, changing return rates, or contributions made at intervals other than once per year.

## Tech stack

- React 19
- Vite 8
- Tailwind CSS 4 with the Vite plugin
- Oxlint
- npm

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Source changes are reflected in the browser through hot module replacement.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally for inspection |
| `npm run lint` | Check the codebase with Oxlint |

## Project structure

```text
module-05/
├── public/
│   └── favicon.png
├── src/
│   ├── assets/                  # Logo and image assets
│   ├── components/
│   │   ├── Card.jsx             # Investment input form
│   │   └── Table.jsx            # Yearly projection table
│   ├── utils/
│   │   └── investment.js        # Projection logic and currency formatter
│   ├── App.jsx                  # State and recalculation flow
│   ├── index.css                # Tailwind import and theme tokens
│   └── main.jsx                 # React entry point
├── index.html                   # Page shell, font, logo, and root element
├── package.json                 # Dependencies and npm scripts
└── vite.config.js               # React and Tailwind Vite plugins
```

## Default values

The application starts with the following example:

| Input | Value |
| --- | ---: |
| Initial investment | $10,000 |
| Annual investment | $1,200 |
| Expected return | 6% |
| Duration | 10 years |

All inputs are recalculated as they change. Keep the duration at one year or more because the results table expects at least one projected year.

## Styling

Tailwind CSS is loaded in `src/index.css` using the CSS-first Tailwind 4 setup. Custom colors, breakpoints, and the Poppins font family are declared in an `@theme` block, so no separate `tailwind.config.js` or PostCSS configuration is required.

## Verification

Before sharing or deploying changes, run:

```bash
npm run lint
npm run build
```

## Deployment

The production build is published from the `gh-pages` branch and uses `public/CNAME` to configure the custom domain `investment.arfadaei.ir`.
