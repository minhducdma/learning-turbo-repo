FROM mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm

# Install global packages
RUN npm install -g pnpm@latest turbo@latest @google/gemini-cli

# Create necessary directories for turbo
RUN mkdir -p /tmp/turbod && chmod 777 /tmp/turbod

WORKDIR /workspace

# Copy package manager files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json .npmrc ./

# Copy all package.json files
COPY apps/api/package.json ./apps/api/
COPY apps/web/package.json ./apps/web/
COPY packages/eslint-config/package.json ./packages/eslint-config/
COPY packages/typescript-config/package.json ./packages/typescript-config/
COPY packages/db/package.json ./packages/db/
COPY packages/ui/package.json ./packages/ui/
COPY packages/dtos/package.json ./packages/dtos/

# Install dependencies
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy source code
COPY . .

# Build packages after all code is copied
RUN pnpm run build

# Install Redis server
RUN apt-get update && apt-get install -y redis-server postgresql-client && rm -rf /var/lib/apt/lists/*

# Ensure node user owns everything
RUN chown -R node:node /workspace /tmp/turbod

# Switch to node user
USER node
