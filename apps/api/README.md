# API Service - Employee Management System

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  API service for the Employee Management System built with NestJS and MikroORM
</p>

## Description

This is the backend API service for the Employee Management System, built with [NestJS](https://github.com/nestjs/nest) and integrated with a PostgreSQL database using MikroORM. This service is part of a monorepo structure managed with Turborepo.

## Features

- RESTful API endpoints for managing employee data
- Database integration with PostgreSQL using MikroORM
- Shared database entities with the `@employee-management/db` package
- Environment-based configuration with dotenv
- Scalable architecture with NestJS modules

## Project Setup

Since this project is part of a Turborepo monorepo, you'll need to run the following commands from the root directory:

```bash
# Install all dependencies and build required packages
$ pnpm install

# If packages are not automatically built, run:
$ pnpm build
```

## Environment Configuration

Create a `.env` file in the api directory with the following variables:

```
DB_NAME=dev-employee-management
DB_USER=user
DB_HOST=db
DB_PORT=5432
```

## Development

```bash
# Start the development server with hot-reload
$ pnpm dev

# If working only on the API service
$ cd apps/api && pnpm dev
```

## Building for Production

```bash
# Build the API service
$ pnpm build

# Run in production mode
$ pnpm start:prod
```

## Testing

```bash
# Run unit tests
$ pnpm test

# Run end-to-end tests
$ pnpm test:e2e

# Generate test coverage
$ pnpm test:cov
```

## Project Structure

```
src/
├── app.controller.ts    # Main application controller
├── app.module.ts        # Main application module with MikroORM configuration
├── app.service.ts       # Main application service
└── main.ts              # Application entry point
```

## Related Packages

- `@employee-management/db` - Shared database entities and configurations
- `web` - Frontend Vue.js application that consumes this API

## License

This project is [MIT licensed](LICENSE).
