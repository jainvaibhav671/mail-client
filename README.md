# Mail Client

A unified mail and chat client that brings together your email accounts (Gmail, Outlook) and team messaging platforms (Google Chat, Microsoft Teams) into a single, cohesive interface.

## Goals

- **Unified Inbox** — View and manage emails from multiple providers in one place
- **Unified Chat** — Access Google Chat, Microsoft Teams, and Slack conversations alongside your email
- **Account Switching** — Seamlessly switch between linked accounts without leaving the app
- **Modern UI** — Clean, fast interface built with Next.js, shadcn/ui, and Tailwind CSS
- **OAuth Authentication** — Sign in with Google or GitHub, then link additional providers
- **AI-Powered Summaries** — (Planned) AI-assisted email and conversation summarization

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4, shadcn/ui |
| Backend | Hono, Bun, Zod |
| Database | PostgreSQL 18, Drizzle ORM |
| Auth | Google OAuth, GitHub OAuth |
| API Testing | Bruno |

## Prerequisites

- [Bun](https://bun.sh) (for backend)
- [Node.js](https://nodejs.org) 20+ (for frontend)
- [Docker](https://www.docker.com) & [Docker Compose](https://docs.docker.com/compose/) (for PostgreSQL)

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd mail-client
```

### 2. Start the database

```bash
docker compose up -d
```

This starts PostgreSQL on port `5432` and pgAdmin on port `5050`.

### 3. Configure environment variables

**Backend** (`backend/.env`):

```env
# GitHub OAuth
GITHUB_OAUTH_CLIENT_ID=your_github_client_id
GITHUB_OAUTH_SECRET=your_github_secret
GITHUB_REDIRECT_URI=http://localhost:3001/api/v1/auth/github/callback

# Google OAuth
GOOGLE_OAUTH_CLIENT_ID=your_google_client_id
GOOGLE_OAUTH_SECRET=your_google_secret
GOOGLE_AUTH_SECRET=your_auth_secret
GOOGLE_REDIRECT_URI=http://localhost:3001/api/v1/auth/google/callback

# Database
DATABASE_URI=postgresql://postgres:postgres@localhost:5432/postgres

# URLs
BASE_URL=http://localhost:3001
FRONTEND_BASE_URL=http://localhost:3000
ENV=development
```

**Frontend** (`frontend/.env`):

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Install dependencies and run

**Backend:**

```bash
cd backend
bun install
bun db:push
bun run dev
```

The API server starts at `http://localhost:3001`.

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

The web app starts at `http://localhost:3000`.

## Project Structure

```
mail-client/
├── backend/           # Hono API server (Bun)
│   ├── src/
│   │   ├── routes/    # API route handlers
│   │   ├── services/  # Business logic
│   │   ├── db/        # Drizzle models
│   │   └── lib/       # Utilities, env validation
│   └── drizzle/       # Database migrations
├── frontend/          # Next.js web app
│   ├── src/
│   │   ├── app/       # App router pages
│   │   ├── components/# UI components
│   │   ├── context/   # React contexts
│   │   └── data/      # Mock data
│   └── ...
├── api/               # Bruno API test collection
├── docker-compose.yml # PostgreSQL + pgAdmin
└── credentials.json   # Google OAuth credentials
```

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/auth/google` | Initiate Google OAuth flow |
| GET | `/api/v1/auth/google/callback` | Google OAuth callback |
| GET | `/api/v1/auth/github` | Initiate GitHub OAuth flow |
| GET | `/api/v1/auth/github/callback` | GitHub OAuth callback |

## Todos

### Auth
- [ ] Session management and token refresh
- [ ] Logout flow
- [ ] Device management UI

### Email
- [ ] IMAP/SMTP integration for Gmail
- [ ] IMAP/SMTP integration for Outlook
- [ ] Real-time email sync (push/IDLE)
- [ ] Compose and send emails
- [ ] Email search and filtering
- [ ] Folder/label management
- [ ] Email attachments

### Chat
- [ ] Google Chat API integration
- [ ] Microsoft Teams API integration
- [ ] Slack API integration
- [ ] Real-time messaging (WebSocket/SSE)
- [ ] Message reactions and replies
- [ ] File sharing in chat

### Features
- [ ] AI-powered email summarization
- [ ] Unified search across email and chat
- [ ] Notification system
- [ ] Keyboard shortcuts
- [ ] Dark/light theme toggle
- [ ] Offline support

### Infrastructure
- [ ] Production deployment setup
- [ ] CI/CD pipeline
- [ ] Rate limiting and CSRF in production
- [ ] Error tracking and logging
- [ ] API documentation
