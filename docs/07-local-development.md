# Local Development

## Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- npm

## Setup Steps

1. **Install Dependencies**
   Run from the monorepo root:
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy the example files:
   ```bash
   cp apps/api/.env.example apps/api/.env
   ```

3. **Start the Database**
   ```bash
   docker-compose up -d
   ```
   *(Note: Ensure Docker Desktop is running)*

4. **Initialize the Database**
   ```bash
   npm run prisma:migrate
   npm run prisma:seed
   ```

5. **Start the Applications**
   ```bash
   npm run dev
   ```
   This will start both the NestJS API (port 3000) and the Vite React app (port 5173).

## Demo Accounts
Password for all demo accounts: `Password123!`

- `platform.admin@example.com`
- `ops@example.com`
- `client.admin@acme.example.com`
- `hr@acme.example.com`
- `worker.one@example.com`
