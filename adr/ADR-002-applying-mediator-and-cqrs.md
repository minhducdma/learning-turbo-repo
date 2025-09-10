# ADR-002: Applying Mediator and CQRS for Business Logic

Date: September 10, 2025

Status: ✅ Accepted

## Context

The default Service pattern in NestJS tends to become a "Fat Service," making maintenance difficult.

Services often call each other directly, creating a tangled web of dependencies that is hard to untangle and test.

**Goal:** Find an architecture that provides clear structure, is easy to extend, and reduces coupling between components.

### Considered Options

**Full Domain-Driven Design (DDD):**

- **Description:** Build rich domain models where business logic is encapsulated within data objects (Entities, Aggregates).
- **Pros:** Extremely powerful for enforcing complex business rules.
- **Cons:** Very complex, steep learning curve, and not a natural fit with NestJS.

**Mediator + CQRS:**

- **Description:** Separate Write (Command) and Read (Query) flows. A Mediator receives actions and dispatches them to specialized Handlers.
- **Pros:** Clear structure, reduced coupling, avoids "Fat Service," easy to test, works well with NestJS (@nestjs/cqrs).
- **Cons:** More files for simple tasks.

## Decision

🎯 We decided to adopt the Mediator and CQRS patterns as the standard architecture for business logic, using the @nestjs/cqrs library.

## Consequences

### Positive Consequences 👍

- **Loose Coupling:** Handlers do not call each other directly. Instead, they communicate via the Mediator by sending Commands or Events. This keeps business logic components independent, making them easier to change or reuse.
- **Clean Structure:** Each business operation is a small, focused Handler. This makes code easy to find, read, and maintain.
- **No More "Fat Service":** Logic is naturally split into Handlers instead of being lumped into a single Service.
- **Performance Optimization:** Separating Read and Write allows for independent optimization. For example, complex data queries can use raw SQL for speed.
- **Easy Testing:** Small, independent Handlers make unit testing straightforward.

### Negative Consequences 👎

- **More Boilerplate:** Even simple CRUD tasks require creating Command/Query and Handler files, which can feel like extra work compared to just writing a Service method.
- **Risk of Anemic Model:** Since logic is in Handlers, Entities may become mere data containers. Care must be taken not to lose essential validation logic in the model.
- **Navigation Overhead:** Developers need to jump between Command/Query and Handler files instead of viewing a single Service file.
