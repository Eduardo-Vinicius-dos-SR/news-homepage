# News Homepage

A responsive news homepage built as a [Frontend Mentor](https://www.frontendmentor.io/) challenge. The project focuses on recreating the supplied desktop and mobile layouts with semantic HTML, Tailwind CSS, and a small amount of JavaScript.

## Preview

> Add a screenshot of your finished project to `assets/images/` and update the path below.

![News Homepage preview](./assets/images/screenshot.png)

## Links

- **Live site:** Add your deployed URL
- **Repository:** Add your GitHub repository URL
- **Frontend Mentor challenge:** https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl

## Built with

- HTML5
- Tailwind CSS v4
- JavaScript
- Tailwind CLI
- Mobile-first responsive workflow
- Git and GitHub

## Getting started

### Prerequisites

Install [Node.js](https://nodejs.org/) (which includes npm) and Git.

Check that they are available:

```bash
node --version
npm --version
git --version
```

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/news-homepage.git
cd news-homepage
```

Or download the repository as a ZIP file and open its folder in your terminal.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the Tailwind watcher

```bash
npm run dev
```

Keep this terminal process running while you work. Tailwind will rebuild the output stylesheet when it detects changes in your source files.

### 4. Open the page

Open `index.html` in your browser using a local development server, such as the **Live Server** extension in Visual Studio Code.

The HTML file should load the generated stylesheet from `dist/output.css`.

### 5. Create a production build

```bash
npm run build
```

This generates a minified stylesheet in `dist/output.css`.

## Tailwind CSS setup

This project uses the Tailwind CSS v4 CLI workflow.

Install the packages:

```bash
npm install tailwindcss @tailwindcss/cli
```

In `src/input.css`, import Tailwind:

```css
@import "tailwindcss";
```

Build the stylesheet in watch mode:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

The project scripts in `package.json` can be configured like this:

```json
{
  "scripts": {
    "dev": "npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch",
    "build": "npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --minify"
  }
}
```

In `index.html`, reference the generated file:

```html
<link rel="stylesheet" href="./dist/output.css">
```

## Suggested project structure

```text
news-homepage/
├── assets/
│   └── images/
├── src/
│   ├── input.css
│   └── script.js
├── dist/
│   └── output.css
├── index.html
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

You can adjust this structure to match the starter files supplied by Frontend Mentor. Keep the original challenge assets organized and avoid renaming files until you have checked where they are used.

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

- [ ] Match the supplied mobile and desktop designs.
- [ ] Make the layout responsive.
- [ ] Add visible hover states to interactive elements.
- [ ] Add visible keyboard focus states.
- [ ] Use semantic HTML elements.
- [ ] Check that images have useful alternative text.
- [ ] Test the navigation and any JavaScript interactions.
- [ ] Check the browser console for errors.

## Development notes

Use this section to record implementation decisions, challenges, and things learned while building the project. Replace this note with your own reflections when the project is complete.

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the challenge and design assets.
- [Tailwind CSS documentation](https://tailwindcss.com/docs/installation/tailwind-cli) for the CLI installation guide.
