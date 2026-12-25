# ServeEase frontend (React + Vite)

## Folder structure

```text
serveease/
├── public/
├── src/
│   ├── assets/
│   ├── components/       # Shared UI components (future extraction)
│   ├── data/             # Static demo data (future extraction)
│   ├── pages/
│   │   ├── AuthPage.jsx  # Login and registration screens
│   │   ├── Dashboard.jsx # Customer / Provider / Admin dashboards
│   │   └── Dashboard.css
│   ├── App.jsx           # Landing page and lightweight URL routing
│   ├── App.css           # Landing page styles
│   ├── Auth.css          # Login / registration styles
│   ├── index.css         # Global styles and curved roadmap
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Install / run

Keep your existing `package.json` and `vite.config.js`. This source uses the dependencies already used by the project:
- react, react-dom
- motion
- lucide-react
- vite

```bash
npm install
npm run dev -- --host 0.0.0.0
npm run build
```

## Routes

- `/` — premium ServeEase landing page
- `/login` — login UI with Customer / Provider / Administrator role selection
- `/register` — registration UI with role selection
- `/customer` — Customer dashboard
- `/provider` — Service Provider dashboard
- `/admin` — Admin dashboard

The landing page now has visible Log in and Get started links in the header, plus three workspace entry cards near the bottom.

## Demo behaviour and important limitation

The login/register form is a frontend-only demo. Submitting the form stores a demo profile in `sessionStorage` and opens the selected role dashboard. It does **not** authenticate a real user, create a database account, or enforce role permissions. Connect the forms to your Express API and add backend authorization before production.

The dashboard currently uses sample data and React state. Changes reset on refresh and are not shared between users until a backend/database is integrated.
