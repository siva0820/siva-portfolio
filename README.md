# Siva Nagendra — Portfolio

Personal portfolio site built with React 19, Vite, and MUI v6. Showcases
experience, projects, and skills, with light/dark theming and Framer Motion
animations throughout.

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [MUI v6](https://mui.com/) (`@mui/material`, `@mui/icons-material`)
- [Emotion](https://emotion.sh/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [React Router v6](https://reactrouter.com/)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

## Available Scripts

| Command           | Description                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`       | Start the Vite dev server with HMR        |
| `npm run build`     | Type-check and build for production       |
| `npm run preview`   | Preview the production build locally      |
| `npm run lint`      | Run Oxlint                                |

## Project Structure

```
src/
  components/    Page sections (Navbar, Hero, About, Projects, Skills,
                 Experience, Contact, Footer)
  theme/         MUI light/dark theme configuration
  assets/        Static assets (resume, images)
  App.jsx        Routes, ThemeProvider, dark mode state
  main.jsx       App entry point
```

## Deployment

This project deploys to [Vercel](https://vercel.com/). `vercel.json`
includes a catch-all rewrite so client-side routes (via React Router) resolve
correctly on direct load and refresh.

```bash
npm run build
```

The production build outputs to `dist/`.

## Contact

- Email: [sivanagendra0820@gmail.com](mailto:sivanagendra0820@gmail.com)
- GitHub: [github.com/siva0820](https://github.com/siva0820)
