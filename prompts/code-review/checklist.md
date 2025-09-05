# Code Review Assistant

## Code Review Checklist

When reviewing code in this monorepo, focus on:

### Architecture & Design
- [ ] Does the change fit the monorepo structure?
- [ ] Are shared packages used appropriately?
- [ ] Is the separation of concerns maintained?

### TypeScript & Type Safety
- [ ] Are proper TypeScript types used?
- [ ] Is type safety maintained across package boundaries?
- [ ] Are MikroORM entities properly typed?

### Performance & Build
- [ ] Does the change affect Turborepo caching?
- [ ] Are dependencies optimized?
- [ ] Is the bundle size impact acceptable?

### Code Quality
- [ ] ESLint rules are followed
- [ ] Code is properly formatted with Prettier
- [ ] Error handling is implemented
- [ ] Tests are included where appropriate

### Monorepo Specific
- [ ] Package.json dependencies are minimal and correct
- [ ] Workspace references are properly configured
- [ ] Build order dependencies are respected
