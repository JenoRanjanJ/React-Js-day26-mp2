# TODO: News Website with SSG and SSR

## Information Gathered
- Current directory is empty, starting a new React project with Vite.
- Implement SSG for homepage (top news) and SSR for individual articles.
- Use JSX, attractive colors (dark theme with blue accents: background #1a1a1a, text #ffffff, accents #00d4ff).

## Plan
1. Initialize Vite React project in current directory. (Manual creation due to command issues)
2. Install necessary dependencies (React Router for routing, and Vite SSR plugins).
3. Create mock news data.
4. Create components: Header, Home (homepage with top news), Article (individual article page).
5. Set up routing with React Router.
6. Configure Vite for prerendering homepage (SSG) and SSR for article pages.
7. Add styling with attractive matching colors.
8. Update main entry points for SSR.

## Dependent Files to be edited
- package.json (via npm install)
- vite.config.js
- src/App.jsx
- src/main.jsx
- src/entry-client.jsx
- src/entry-server.jsx
- src/pages/Home.jsx
- src/pages/Article.jsx
- src/components/Header.jsx
- src/data/news.js
- src/styles.css
- index.html

## Followup steps
- [x] Run development server to test.
- [x] Build for production.
- [x] Serve static files.
