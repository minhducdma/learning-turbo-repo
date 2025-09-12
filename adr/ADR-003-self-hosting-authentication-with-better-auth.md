# ADR-003: Self-Hosting Authentication with Better Auth

## Date

September 12, 2025

## Status

✅ Accepted

## Context

Our application requires a robust, secure, and scalable authentication system. The primary goal is to select a solution that grants us complete control over user data and authentication logic, aligns with our microservice architecture, and remains cost-effective as we scale.

## Considered Options

### Third-Party Authentication Services:

#### Auth0:

- **Description**: A comprehensive, cloud-based identity platform.
- **Pros**: Rapid implementation, managed infrastructure, strong documentation.
- **Cons**:
  - Cost scales directly with Monthly Active Users (MAU), creating unpredictable future expenses (starts at $23/mo for 1,000 MAU).
  - Inflexible authentication flows restrict our ability to implement bespoke user journeys.
  - Proprietary features create a high risk of vendor lock-in.

#### Firebase Auth:

- **Description**: Google's managed authentication service within the Firebase ecosystem.
- **Pros**: Simple to integrate, generous free tier (up to 50K MAU), pre-built UI.
- **Cons**:
  - Lacks the customization required for our planned enterprise features.
  - Creates deep dependency on the Google Cloud ecosystem, hindering future portability.
  - Data residency constraints could create future compliance challenges.

#### AWS Cognito:

- **Description**: An authentication and user identity service from AWS.
- **Pros**: Tight integration with the AWS ecosystem, highly scalable.
- **Cons**:
  - Notorious for configuration complexity, increasing implementation overhead and risk of misconfiguration.
  - Deepens our dependency on a single cloud provider.
  - Costs accrue at $0.0055 per MAU beyond the free tier.

### Self-Hosted Solutions:

#### Custom JWT Implementation:

- **Description**: Building an authentication service from scratch using JWT libraries.
- **Pros**: Maximum control, zero external dependencies.
- **Cons**:
  - Significant development overhead (estimated 4-6 weeks), diverting engineering resources from core product features.
  - High risk of introducing security vulnerabilities without dedicated identity expertise, as highlighted by OWASP.

#### Better Auth:

- **Description**: A self-hosted authentication framework built on open standards like OAuth 2.0, JWT, and JWKS.
- **Pros**:
  - Full data sovereignty meets critical compliance and data residency requirements.
  - Highly customizable to support complex, multi-tenant authentication flows.
  - Standards-based approach (OAuth 2.0) ensures interoperability.
  - Natively supports a distributed, microservices architecture.
- **Cons**:
  - Requires allocation of internal DevOps resources for setup and management.
  - The engineering team assumes full responsibility for maintenance and uptime.
  - Initial implementation effort is non-trivial (estimated 2-3 weeks).

## Decision

🎯 We will self-host our authentication using the Better Auth framework.

## Rationale

This decision is based on three key factors: long-term cost, architectural alignment, and product flexibility.

### Cost-Effectiveness:

Self-hosting with Better Auth presents a dramatic cost advantage at scale. Based on a projection of 50,000 users within 18 months, the monthly costs are:

- **Auth0**: ~$1,150/month
- **Cognito**: ~$275/month
- **Better Auth**: ~$40/month (infrastructure)

This translates to an estimated 70-85% cost savings over three years compared to third-party providers.

## Consequences

### Positive Consequences 👍

- **Data Sovereignty**: We retain absolute control over user data, simplifying compliance with regulations like GDPR.
- **Significant Cost Savings**: Drastically lower operational costs at scale, freeing up budget for core product development.
- **Unrestricted Customization**: We can build any authentication experience our product requires without being constrained by a vendor's feature set.
- **Seamless Integration**: The standards-based approach minimizes friction when integrating with our current and future microservices.
- **Security Control**: We have direct control over the implementation of security protocols, allowing for rapid audits and adjustments.

### Negative Consequences 👎

- **Challenging Setup**: The initial setup process is complex and requires significant expertise.
- **Limited Flexibility**: The framework lacks some advanced features, making it less adaptable to certain edge cases.
- **Ongoing Development**: As the library is still under active development, stability and long-term support are not guaranteed.
