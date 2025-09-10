# Learning Turbo Repo 🚀

> - A modern monorepo learning project built with Turborepo, featuring a Vue.js frontend, NestJS backend, and shared packages.
> - This project is built using **NestJS** for the backend and **Vue.js** for the frontend.
> - The monorepo structure is managed using **Turborepo** and **pnpm** for package management.
> - The database is **PostgreSQL**, and the project is containerized using **Docker**.
> - The project is set up with a **DevContainer** for a seamless development experience.

---

## 🚀 Quick Start

### ✅ Prerequisites

- [**Docker**](https://www.docker.com/)
- **VSCode Editor** (with [Dev Container Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installed)

---

## ⚙️ Getting Started with Dev Container

> All environment setup is automated using **DevContainer**.

1. **Clone the repo**:

   ```bash
   git clone https://github.com/M2Vietnam/learning-turbo-repo.git
   cd learning-turbo-repo
   ```

2. **Open in VSCode** (with Dev Container extension installed).

3. **Reopen in Container** when prompted or from the command palette:

   ```
   Dev Containers: Reopen in Container
   ```

4. **Everything is set up**, including:
   - **VSCode Editor** (with all the necessary extensions installed)
   - **Node.js v22.16.0**
   - **pnpm@9.12.0**
   - **PostgreSQL 17.0** is ready to use with the following credentials:
     - **Host:** `localhost`
     - **Port:** `5432`
     - **User:** `postgres`
     - **Password:** `password`
     - **Database:** `employee_management`
   - [**Turbo CLI**](https://turbo.build/)
   - [**Nest CLI**](https://docs.nestjs.com/cli/overview)
   - [**MikroORM CLI**](https://mikro-orm.io/docs/installation)

5. And **everything is auto-bootstrapped**, including:
   - Project dependencies (`pnpm install`)
   - Database schema and sample data are automatically set up.

6. **Next steps**:
   - Quick start with the `api` app: [docs](./apps/api/README.md)
   - Quick start with the `web` app: [docs](./apps/web/README.md)

---

### 🛠️ Environment Configuration

Create `.env` file in `packages/db/`:

```bash
# packages/db/.env
DB_NAME=dev_employee_management
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
```

### 🚀 Start Development

```bash
# Build database package first
pnpm --filter @employee-management/db build

# Run database migrations
pnpm --filter @employee-management/db migration:up

# Seed database with sample data
pnpm --filter @employee-management/db seeder:run

# Start all applications
pnpm dev
```

**Applications will be available at:**

- 🌐 **Frontend (Vue.js):** http://localhost:8080
- 🚀 **Backend API (NestJS):** http://localhost:3000

## 📂 Project Structure

```
learning-turbo-repo/
├── apps/
│   ├── api/                    # NestJS backend API
│   └── web/                    # Vue.js frontend
├── packages/
│   ├── db/                     # Database entities & migrations
│   ├── dtos/                   # Shared data transfer objects
│   ├── ui/                     # Shared React components
│   ├── eslint-config/          # ESLint configurations
│   └── typescript-config/      # TypeScript configurations
└── turbo.json                  # Turborepo configuration
```

## �️ Development Commands

### Run Individual Applications

```bash
# Frontend only
pnpm --filter web dev

# Backend only
pnpm --filter api start:dev

# Watch both apps
pnpm dev
```

### Database Operations

```bash
# Create new migration
pnpm --filter @employee-management/db migration:create

# Run pending migrations
pnpm --filter @employee-management/db migration:up

# Rollback last migration
pnpm --filter @employee-management/db migration:down

# Reset database with fresh data
pnpm --filter @employee-management/db migration:fresh
pnpm --filter @employee-management/db seeder:run
```

### Code Quality

```bash
# Lint all packages
pnpm lint

# Fix linting issues
pnpm lint:fix

# Fix format issues
pnpm format

# Type checking
pnpm check-types

# Build all packages
pnpm build
```

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps                           # Check all containers
docker-compose ps                   # If using docker-compose

# Check PostgreSQL connection from DevContainer
pg_isready -h localhost -p 5432

# Restart database
docker restart postgres-dev         # For docker run
docker-compose restart postgres     # For docker-compose

# View PostgreSQL logs
docker logs postgres-dev           # For docker run
docker-compose logs postgres       # For docker-compose
```

### Port Conflicts

- **Frontend (8080):** Change port in `apps/web/vue.config.js`
- **Backend (3000):** Change port in `apps/api/src/main.ts`

### Build Issues

```bash
# Clean and rebuild
pnpm clean
pnpm install
pnpm build
```

## 🏗️ Tech Stack

- **Monorepo:** Turborepo + pnpm workspaces
- **Backend:** NestJS + TypeScript + MikroORM
- **Database:** PostgreSQL
- **Frontend:** Vue.js 3 + Vue CLI
- **Shared:** TypeScript configs, ESLint configs, UI components

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and test locally
4. Commit changes: `git commit -m 'Add amazing feature'`
5. Push to branch: `git push origin feature/amazing-feature`
6. Open Pull Request

**Happy Learning! 🎉**
