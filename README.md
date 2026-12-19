# FullStackFolio

A personal portfolio built with Next.js, React, and CSS. It includes pages for the home screen, biography, contact information, and a user-management dashboard connected to a separate Express API.

## Features

- Responsive portfolio pages for Home, About, Projects, and Contact.
- Extensible project showcase with screenshots, descriptions, technology lists, and demo/source links.
- Contact form with basic input checks and backend email delivery.
- User dashboard for viewing, searching, creating, updating, deactivating, reactivating, and deleting users.
- Login screen backed by an HTTP-only session cookie.
- A same-origin Next.js route that forwards API requests to the backend.
- Shared page content, styles, and portfolio information under `app/`.

## Requirements

- Node.js and npm.
- Access to the BackEndPortfolio API for login, email, and user-management features.

The backend is a separate project. The frontend defaults to the deployed API at `https://backendportfolio-8r5l.onrender.com`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3006](http://localhost:3006).

To use a different backend, create `.env.local` in the project root:

```env
BACKEND_URL=http://localhost:3003
```

`BACKEND_URL` is the backend's base address; do not add `/api` to the end. Restart the Next.js server after changing this value.

## Available commands

| Command         | Purpose                                          |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Start the local development server on port 3006. |
| `npm run build` | Create and type-check a production build.        |
| `npm run start` | Serve the production build.                      |
| `npm run lint`  | Run ESLint.                                      |

## Main routes

| Route        | Page                                    |
| ------------ | --------------------------------------- |
| `/`          | Portfolio home page                     |
| `/Aboutme`   | Biography, experience, and education    |
| `/contact`   | Contact form and social links           |
| `/login`     | Sign-in form                            |
| `/projects`  | Public project showcase                 |
| `/dashboard` | Authenticated user-management dashboard |

## Project layout

```text
app/
  api/backend/[...path]/route.ts  Same-origin API forwarding to the backend
  Components/                     Reusable page and dashboard components
  Data/user.js                    Portfolio text and profile information
  Pages/                          Page layouts assembled from components
  projects/page.tsx               Public project showcase route
  dashboard/page.tsx              Session check and dashboard route
  services/apiService.js          Frontend functions for backend requests
  Styles/                         Page and component styles
  login/                          Login page and its styles
```

## Authentication and API requests

The browser sends API calls to `/api/backend/...` on the same site as the frontend. The Next.js route forwards each request to `${BACKEND_URL}/api/...` and passes along the session cookie. This lets the browser keep the HTTP-only cookie under the frontend's domain instead of relying on a cross-site cookie from the backend.

The dashboard page checks the session before displaying the user-management tools. This check is for page flow and user experience; it is not a security boundary by itself. The backend must continue checking authentication and permissions on protected API routes. The public Projects page contains portfolio cards and does not change the dashboard API or its authentication.

## Deployment

Deploy the frontend through Vercel. Set `BACKEND_URL` in the Vercel project's environment variables to the backend base URL, for example:

```env
BACKEND_URL=https://backendportfolio-8r5l.onrender.com
```

The backend must be running and its authentication, cookie, and allowed-origin settings must match the deployed frontend. Deploy the backend separately through its own hosting service.
