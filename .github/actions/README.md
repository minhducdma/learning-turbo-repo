# Custom GitHub Actions

This directory contains reusable custom actions for the Employee Management monorepo.

## Available Actions

### 🔧 setup-node-pnpm

Sets up Node.js, pnpm and caches dependencies.

**Inputs:**

- `node-version` (optional): Node.js version to use (default: '22')
- `pnpm-version` (optional): pnpm version to use (default: '9.12.0')
- `install-deps` (optional): Whether to install dependencies (default: 'true')

**Usage:**

```yaml
- name: Setup Node.js and pnpm
  uses: ./.github/actions/setup-node-pnpm
  with:
    node-version: "22"
    install-deps: "true"
```

### 🔨 build-packages

Builds packages with optional filtering and artifact upload.

**Inputs:**

- `filter` (optional): Turbo filter pattern
- `environment` (optional): Build environment (default: 'development')
- `upload-artifacts` (optional): Whether to upload artifacts (default: 'false')

**Usage:**

```yaml
- name: Build packages
  uses: ./.github/actions/build-packages
  with:
    filter: "./packages/*"
    upload-artifacts: "true"
```

### 🔍 quality-check

Runs linting, formatting check and type checking.

**Inputs:**

- `skip-lint` (optional): Skip linting (default: 'false')
- `skip-format-check` (optional): Skip format checking (default: 'false')
- `skip-type-check` (optional): Skip type checking (default: 'false')
- `filter` (optional): Turbo filter pattern

**Usage:**

```yaml
- name: Run quality checks
  uses: ./.github/actions/quality-check
  with:
    filter: "./apps/api"
```

### 📢 notify

Sends notifications about workflow status.

**Inputs:**

- `status` (required): Status to report (success/failure/warning)
- `title` (required): Notification title
- `message` (optional): Notification message
- `webhook-url` (optional): Webhook URL for notifications

**Usage:**

```yaml
- name: Notify success
  uses: ./.github/actions/notify
  with:
    status: "success"
    title: "Deployment Completed"
    message: "Successfully deployed to staging"
```

## Benefits

- **DRY Principle**: Avoid repeating common setup steps
- **Consistency**: Standardized setup across all workflows
- **Maintainability**: Single place to update common logic
- **Reusability**: Can be used in multiple workflows
- **Cleaner Workflows**: Workflows are more readable and focused
