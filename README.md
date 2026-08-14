# Daily - Personal Digital Museum

A minimalist, technically sophisticated web application for documenting daily moments through photos, audio, media links, and personal writing. Inspired by editorial design, digital brutalism, and Tokyo art culture.

## Features

- **Daily Entries**: Create entries with custom dates
- **Media Support**:
  - Multiple image uploads with captions
  - Custom MP3 audio player for daily songs
  - Embed YouTube videos, tweets, TikToks, and external links
- **Clean Editorial Design**: Minimal aesthetic with serif typography, generous white space, and subtle accent colors
- **Fully Responsive**: Works on desktop and mobile
- **PostgreSQL Database**: Robust data persistence
- **File Uploads**: Images and audio stored on server

## Tech Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- CSS Modules for scoped styling
- Vite for fast development

### Backend
- Node.js + Express with TypeScript
- PostgreSQL database
- Multer for file uploads
- CORS, Helmet, Compression middleware

### Architecture
- Monorepo with workspaces (client, server, shared)
- Shared TypeScript types between frontend and backend
- RESTful API design
- Type-safe throughout

## Development Setup

### Prerequisites

- Node.js 20+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up PostgreSQL database:**

```bash
# Create a database called 'daily'
createdb daily

# Or using psql:
psql -U postgres
CREATE DATABASE daily;
\q
```

3. **Configure environment variables:**

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/daily

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./server/uploads

# Client URL (for CORS)
CLIENT_URL=http://localhost:5173
```

4. **Run database migrations:**

```bash
npm run migrate --workspace=server
```

5. **Start development servers:**

```bash
# Start both client and server
npm run dev

# Or start separately:
npm run dev:client   # Frontend on http://localhost:5173
npm run dev:server   # Backend on http://localhost:3001
```

## Building for Production

```bash
# Build all packages
npm run build

# Start production server
npm start
```

## Project Structure

```
daily/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── db/            # Database connection & migrations
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # Data models
│   │   ├── routes/        # API routes
│   │   └── index.ts       # Server entry point
│   └── package.json
├── shared/                # Shared TypeScript types
│   ├── src/
│   │   └── types.ts
│   └── package.json
└── package.json           # Root workspace config
```

## API Endpoints

### Entries

- `GET /api/entries` - Get all entries (paginated)
- `GET /api/entries/:id` - Get entry by ID
- `GET /api/entries/date/:date` - Get entry by date
- `POST /api/entries` - Create new entry (multipart/form-data)
- `PUT /api/entries/:id` - Update entry (multipart/form-data)
- `DELETE /api/entries/:id` - Delete entry
- `DELETE /api/entries/:id/images/:imageId` - Delete image
- `DELETE /api/entries/:id/audio` - Delete audio
- `DELETE /api/entries/:id/media/:mediaId` - Delete media link

### Static Files

- `GET /uploads/:filename` - Access uploaded files

## Deployment to Fly.io

### Prerequisites

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Sign up and authenticate:
```bash
fly auth signup
# or
fly auth login
```

### Deploy Steps

1. **Create Fly app:**

```bash
fly launch
```

Answer the prompts:
- App name: Choose your app name
- Region: Choose closest to you
- PostgreSQL: Yes (select appropriate plan)
- Upstash Redis: No

2. **Create volume for uploads:**

```bash
fly volumes create daily_uploads --size 1
```

3. **Set secrets:**

```bash
fly secrets set DATABASE_URL="postgresql://..." \
  NODE_ENV=production \
  MAX_FILE_SIZE=10485760
```

4. **Deploy:**

```bash
fly deploy
```

5. **Run migrations:**

```bash
fly ssh console
node dist/db/migrate.js
exit
```

6. **Open your app:**

```bash
fly open
```

### Custom Domain

1. Add your domain:
```bash
fly certs add yourdomain.com
```

2. Add DNS records as instructed by Fly

## Design Philosophy

This project embodies a unique aesthetic blend:

- **Minimal & Intellectual**: Generous white space, thoughtful typography
- **Editorial Quality**: Serif body text, sans-serif headlines, monospace UI elements
- **Digital Brutalism**: Sharp contrasts, experimental touches, honest interfaces
- **Tokyo Art Energy**: Quiet, literary, slightly archival feeling

### Typography

- **Serif** (Georgia): Body text, content
- **Sans-serif** (System fonts): Headlines, navigation
- **Monospace** (Courier New): UI elements, metadata

### Color Palette

- Black text on white background
- Thin red accent lines (#cc0000)
- Subtle grays for secondary information

## Contributing

This is a personal project, but feel free to fork and adapt for your own use!

## License

MIT



