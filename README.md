# Rany Ghazzawi - Portfolio Website

A modern, responsive portfolio website built with Vue.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern and clean design
- 🌙 Dark mode support
- 📱 Fully responsive
- ⚡ Fast and optimized performance
- 🎯 SEO friendly
- 📝 Contact form
- 📊 Project showcase
- 💼 Experience timeline
- 🔗 Social media integration

## Tech Stack

- Vue.js 3
- TypeScript
- Tailwind CSS
- Headless UI
- Heroicons
- VueUse

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/RanyG961/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Vue components
│   ├── Navigation.vue
│   ├── Experience.vue
│   ├── Projects.vue
│   └── Contact.vue
├── App.vue          # Root component
└── main.ts          # Application entry point
```

## Customization

1. Update personal information in the components
2. Modify the color scheme in `tailwind.config.js`
3. Add your own projects in `Projects.vue`
4. Update the contact form handling in `Contact.vue`

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
