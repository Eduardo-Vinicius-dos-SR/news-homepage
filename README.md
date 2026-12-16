# News Homepage

A responsive news homepage built as a [Frontend Mentor](https://www.frontendmentor.io/) challenge. The project uses semantic HTML, Tailwind CSS v4 and JavaScript.

## Preview
![News Homepage preview](./assets/images/screenshot.png)

## Links

- **Live site:** [Add your deployed project URL](https://news-homepage0f.netlify.app)
- **Frontend Mentor:** [News homepage challenge](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl)

## Features

- Responsive layout for mobile and desktop screens.
- Desktop layout built with CSS Grid.
- Mobile navigation menu.
- Interactive hover states for navigation links and other interactive elements.
- Hash-based navigation between the homepage and news sections.
- News content rendered dynamically with JavaScript.
- Custom Inter typography.
- Semantic HTML and descriptive image alternative text.

## Built with

- HTML5
- Tailwind CSS v4
- JavaScript
- CSS Grid
- Mobile-first responsive design

## Getting started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and npm installed.

### Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/Eduardo-Vinicius-dos-SR/news-homepage
   ```

2. Open the project folder:

   ```bash
   cd news-homepage
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Run the project

Start the Tailwind CSS development process:

```bash
npm run dev
```

Keep this command running while you work. Then open `index.html` with the VS Code Live Server extension.

### Build for production

Generate the minified CSS file:

```bash
npm run build
```

## Tailwind CSS configuration

The project uses Tailwind CSS v4 with the CLI. The scripts are configured in `package.json`:

```json
{
  "scripts": {
    "dev": "npx @tailwindcss/cli -i ./src/css/input.css -o ./dist/output.css --watch",
    "build": "npx @tailwindcss/cli -i ./src/css/input.css -o ./dist/output.css --minify"
  }
}
```

The main stylesheet imports Tailwind and the project's custom variables:

```css
@import "tailwindcss";
@import "./variables.css";
```

## Project structure

```text
news-homepage/
├── assets/
│   ├── fonts/
│   └── images/
├── dist/
│   └── output.css
├── src/
│   ├── css/
│   │   ├── input.css
│   │   └── variables.css
│   └── js/
│       ├── index.js
│       └── router.js
├── index.html
├── package.json
└── README.md
```

## Design reference

This project is based on the [Frontend Mentor News Homepage challenge](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl).

## Design reference

The supplied Frontend Mentor style guide specifies:

| Token | Value |
|---|---|
| Soft orange | `hsl(35, 77%, 62%)` |
| Soft red | `hsl(5, 85%, 63%)` |
| Off-white | `hsl(36, 100%, 99%)` |
| Grayish blue | `hsl(233, 8%, 79%)` |
| Dark grayish blue | `hsl(236, 13%, 42%)` |
| Very dark blue | `hsl(240, 100%, 5%)` |
| Font | Inter |
| Font weights | 400, 700, 800 |
| Paragraph size reference | 15px |
| Design reference widths | 375px mobile / 1440px desktop |

Test the layout across the full range of screen sizes, not only the two reference widths.

## Challenge requirements

- [x] Match the supplied mobile and desktop designs.
- [x] Make the layout responsive.
- [x] Add visible hover states to interactive elements.
- [ ] Add visible keyboard focus states.
- [x] Use semantic HTML elements.
- [x] Check that images have useful alternative text.
- [x] Test the navigation and any JavaScript interactions.
- [ ] Check the browser console for errors.

## Development notes

Use this section to record implementation decisions, challenges, and things learned while building the project. Replace this note with your own reflections when the project is complete.

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the challenge and design assets.
- [Tailwind CSS documentation](https://tailwindcss.com/docs/installation/tailwind-cli) for the CLI installation guide.
