# MERN Stack Notes Application with Secure Authentication

A full-stack notes app for organizing ideas with categories and JWT-authenticated, user-scoped Notes CRUD.

[![CI](https://github.com/Faheembukshprog/mern-notes-app/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Faheembukshprog/mern-notes-app/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-not%20specified-lightgrey)](#license)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022.12%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8+-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-9-880000)](https://mongoosejs.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

## Architecture Highlights

- **MVC backend:** Express routes dispatch to controllers, backed by Mongoose models.
- **JWT route guards:** Authenticated category and Notes routes verify bearer tokens.
- **User-scoped data:** Notes reads and mutations are constrained to the authenticated user.
- **Production safeguards:** Startup validates required environment variables and production CORS origins.
- **Automated verification:** GitHub Actions audits and tests the backend, audits frontend dependencies, and builds the frontend on pushes and pull requests to `main`.

## GitHub Repository Metadata

- **Description:** Secure MERN notes application with JWT authentication, user-scoped CRUD, and automated CI.
- **Suggested topics:** `mern`, `react`, `nodejs`, `express`, `mongodb`, `jwt-auth`, `rest-api`, `fullstack`, `portfolio-project`

## Features

- Account signup and login using bcrypt password hashing and JWTs, with frontend login/sign-out.
- Authenticated category API for creating, listing, updating, and deleting shared categories; the current UI supports listing, adding, and deleting.
- JWT-protected Notes API with per-user scoping and create, list, update, and delete operations.
- React dashboard for listing and managing notes, with optional category assignment and loading/error feedback.

## Tech Stack

- **Frontend:** React 19, React Router 7, Vite 7, Tailwind CSS 4, Axios
- **Backend:** Node.js, Express 5, Mongoose 9, JSON Web Tokens, bcrypt
- **Database:** MongoDB
- **Package manager:** npm (separate frontend and backend packages)

## Getting Started

### Prerequisites

- Node.js 20.19+ (or 22.12+) and npm
- MongoDB running locally, or a MongoDB connection URI

### 1. Get the code and install dependencies

```sh
git clone https://github.com/Faheembukshprog/mern-notes-app.git
cd mern-notes-app

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure the backend

From the repository root, copy the example environment file:

```powershell
Copy-Item backend\.env.example backend\.env
```

On macOS or Linux:

```sh
cp backend/.env.example backend/.env
```

Edit `backend/.env` and set a unique `JWT_SECRET` of at least 32 characters. Keep `.env` private; it is ignored by Git. Configure `MONGO_URI` with a valid MongoDB connection string and set `PORT` if port `3000` is occupied. The server validates required configuration and exits before listening if it is missing or invalid.

| Variable | Purpose | Default |
|---|---|---|
| `PORT` | Backend HTTP port | `3000` |
| `MONGO_URI` | MongoDB connection string | Required; see `backend/.env.example` |
| `JWT_SECRET` | Secret used to sign and verify auth tokens | Required; at least 32 characters |
| `CORS_ORIGIN` | Comma-separated allowed browser origins | `http://localhost:5173` |

For a non-default API URL, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL`. Restart Vite after changing frontend environment variables.

### 3. Start the backend

In a terminal:

```sh
cd backend
npm run dev
```

After MongoDB connects successfully, the API is available at `http://localhost:3000` by default.

### 4. Start the frontend

In a second terminal:

```sh
cd frontend
npm run dev
```

Open the local URL printed by Vite. The frontend API client currently targets `http://localhost:3000/api`.

Create an account at `/signup`, then sign in at `/login`. The browser stores the JWT in local storage and sends it to protected Notes and category routes. Use **Sign out** to remove the token.

New signups always receive the `user` role. To grant or remove admin access, first create the account, then from `backend/` run:

```sh
npm run set-role -- admin alice@example.com
```

Use `user` instead of `admin` to revoke admin access. This command updates MongoDB directly and requires database credentials; there is no public admin-promotion endpoint. Admin-only category permissions read the current database role, so revocation applies to API requests immediately. Sign out and back in to refresh the role shown in the frontend.

On the Home page, use **Import CSV** to import notes. CSV files must be at most 2 MB, contain a header and up to 1,000 data rows, and include `title` and `content` columns. An optional `category` column accepts an existing category name or ID. For example:

```csv
title,content,category
"Shopping list","Apples, bread, milk",Personal
Meeting notes,"Discuss launch plan",2
```

Every imported note belongs to the currently signed-in user.

Import [the Postman collection](./postman/mern-notes-app.postman_collection.json), set its `email` and `password` variables, then run **Sign up** and **Log in** in that order. The login request saves the JWT for subsequent requests. Category create/update/delete requests require an admin token; the collection’s CSV import request prompts you to select [the sample CSV](./postman/examples/notes.csv).

### 5. Build the frontend

```sh
cd frontend
npm run build
```

Run backend security and ownership-scope tests:

```sh
cd backend
npm test
```

## License

No root-level license has been selected for this repository yet. The `license` field in `backend/package.json` describes that package only; choose and add a repository-wide `LICENSE` before advertising the full project under an open-source license.

## Production Deployment

The repository includes a Vercel SPA rewrite in `frontend/vercel.json`. The existing Render Blueprint remains in `render.yaml` as a historical fallback until the Railway migration is verified.

### Railway backend migration

1. In Railway, create a project and add the existing GitHub repository as a service.
2. Set the service **Root Directory** to `/backend`. Do not configure the frontend as part of this service.
3. Keep **Builder** set to **Railpack**. Railway detects the Node.js backend; Railpack requires no Dockerfile or `railway.json` for this project.
4. Use `npm ci` as the build command if a command override is desired. Use `npm start` as the start command. The backend package declares a compatible Node.js runtime and starts on Railway's assigned `PORT`.
5. Set the service variables:
   - `NODE_ENV=production`
   - `MONGO_URI` — the existing MongoDB Atlas connection string, preserving the `notesapp` database
   - `JWT_SECRET` — a private random secret of at least 32 characters
   - `CORS_ORIGIN` — the exact Vercel frontend origin, such as `https://your-notes-app.vercel.app`; separate multiple origins with commas
6. Configure `/health` as the Railway HTTP healthcheck path. The endpoint returns `200` only while MongoDB is connected and ready.
7. In MongoDB Atlas Network Access, add the network rule permitted by your Railway plan. Prefer Railway static outbound IP allowances when available instead of a permissive temporary rule. If broad access is required, restrict database users and credentials and document the temporary exception; unrestricted `0.0.0.0/0` access has more security exposure.
8. Deploy and verify `https://<railway-domain>/health` without exposing credentials.
9. In Vercel, set `VITE_API_BASE_URL` to the Railway public base URL plus `/api`, for example `https://notesapp-api.up.railway.app/api`, and redeploy the frontend.

Do not change or recreate the Atlas cluster or database collections as part of the migration. Railway and Vercel supply runtime configuration only; all existing application data remains in MongoDB Atlas.

#### Railway troubleshooting

- **Service does not start:** confirm the root directory is `/backend`, `npm start` is configured, and `MONGO_URI` and `JWT_SECRET` are present.
- **Configuration exits during startup:** verify that `MONGO_URI` is a valid `mongodb://` or `mongodb+srv://` URI and `CORS_ORIGIN` contains exact origins without paths.
- **Healthcheck fails:** verify Atlas Network Access and database credentials, then review Railway logs. `/health` returns `503` when MongoDB is disconnected or unavailable.
- **Browser CORS error:** set `CORS_ORIGIN` to the exact Vercel origin, then redeploy the backend.
- **Frontend still calls Render:** update `VITE_API_BASE_URL` in the Vercel Production environment and redeploy.

#### Railway rollback

Keep the existing Render service running until Railway health and smoke tests pass. If rollback is needed, set the Vercel `VITE_API_BASE_URL` back to the verified Render URL plus `/api`, redeploy the frontend, and remove or disable the Railway service only after traffic is restored.

The Blueprint explicitly selects Render's **Free** web-service plan. Together with Atlas Free and Vercel Hobby, this avoids a recurring service charge, but free tiers have limits: Render sleeps after 15 minutes without traffic and can take about a minute to wake. Review each provider's billing page and do not upgrade plans or enable paid add-ons if you need to stay at $0.

### 1. Provision MongoDB Atlas

1. Create an Atlas project and cluster, then create a database user with a strong password.
2. In Network Access, allow connections from the backend hosting provider. Prefer the provider's static outbound IPs and restrict the rule as much as your hosting plan permits.
3. Copy the Atlas `mongodb+srv://` connection string, replace its credential placeholders, and use the `notesapp` database name.
4. Keep this URI private and add it only to the backend host's secret environment configuration.

### 2. Deploy the backend to Render

1. Push the repository to GitHub and select **New → Blueprint** in Render; connect the repository and let Render read the root `render.yaml`.
2. Set the prompted `MONGO_URI` to the Atlas URI, `JWT_SECRET` to a cryptographically random unique value of at least 32 characters, and `CORS_ORIGIN` to the exact frontend origin (for example `https://your-notes-app.vercel.app`, without a path or trailing slash). Multiple origins may be comma-separated.
3. The Blueprint sets `NODE_ENV=production`; Render supplies `PORT`. It installs dependencies from `backend/` and runs `npm start`.
4. Wait for the service to start, then record its public base URL, such as `https://notesapp-api.onrender.com`.

To configure Render manually, choose **Node**, set the root directory to `backend`, the build command to `npm install`, and the start command to `npm start`. Add `NODE_ENV`, `MONGO_URI`, `JWT_SECRET`, and `CORS_ORIGIN` in the Render environment settings.

### 3. Deploy the frontend to Vercel

1. Import the GitHub repository in Vercel and set **Root Directory** to `frontend`.
2. Set build command to `npm run build` and output directory to `dist`. The default `npm install` install command is sufficient.
3. Set `VITE_API_BASE_URL` in the Vercel Production environment to the Render URL plus `/api`, e.g. `https://notesapp-api.onrender.com/api`.
4. Deploy. The `frontend/vercel.json` rewrite serves `index.html` for client-side routes. Add the exact Vercel origin to Render's `CORS_ORIGIN`.
5. Redeploy/restart the affected service after changing environment variables.

### 4. Live smoke-test checklist

1. **Signup:** create a new account with a valid email and a password of at least 12 characters.
2. **Login/session:** sign in and confirm the authenticated view loads and the JWT is persisted under `token` in browser local storage. Do not share the token.
3. **Notes CRUD:** create a note, edit its title/content, reload to confirm persistence, and delete it.
4. **Categories:** confirm categories load while signed in. Verify category endpoints reject requests without a JWT; the deployed frontend should send one.
5. **Sign out:** confirm sign-out removes the token and protected Notes/category data requires signing in again.
6. **Cross-origin/API:** check browser developer tools for successful API responses and no CORS errors. A non-allowlisted origin must not receive an allow-origin response.

### Production environment variables

| Service | Variable | Required value |
|---|---|---|
| Render backend | `NODE_ENV` | `production` (set by Blueprint) |
| Render backend | `NODE_VERSION` | `22.12.0` (set by Blueprint) |
| Render backend | `PORT` | Supplied by Render; do not hardcode |
| Render backend | `MONGO_URI` | Private Atlas connection string |
| Render backend | `JWT_SECRET` | Private random value, at least 32 characters |
| Render backend | `CORS_ORIGIN` | Exact Vercel origin(s), comma-separated if needed |
| Vercel frontend | `VITE_API_BASE_URL` | Render URL plus `/api` |

## API Overview

All routes are prefixed with `/api`.

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| `POST` | `/auth/signup` | Create an account | No |
| `POST` | `/auth/login` | Sign in and receive a JWT | No |
| `POST` | `/category/add-cat` | Create a shared category | Admin JWT |
| `GET` | `/category/get-cat` | List shared categories | Bearer JWT |
| `PUT` | `/category/update_cat/:id` | Update a shared category | Admin JWT |
| `DELETE` | `/category/delete_cat/:id` | Delete a shared category | Admin JWT |
| `POST` | `/notes/add-note` | Create a note | Bearer JWT |
| `GET` | `/notes/get-notes` | List the signed-in user's notes | Bearer JWT |
| `PUT` | `/notes/update-note/:id` | Update an owned note | Bearer JWT |
| `DELETE` | `/notes/delete-note/:id` | Delete an owned note | Bearer JWT |
| `POST` | `/notes/import-csv` | Import notes from multipart form field `file` | Bearer JWT |

## Current Limitations

- Categories are shared among authenticated users (not individually owned). Add category ownership and plan a data migration if per-user categories become a requirement.
- JWTs are stored in browser local storage; evaluate an HttpOnly secure-cookie design before a public production deployment.

## Security

Never commit `.env` or real credentials. Use a unique production-grade JWT secret and configure `CORS_ORIGIN` to the exact deployed frontend origin before deployment. Signup requires a password between 12 and 72 UTF-8 bytes (bcrypt's maximum input size).
