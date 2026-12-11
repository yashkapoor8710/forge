# ADR-001: Adopt Modular Monolith Architecture

## Status

Accepted

## Context

Forge will contain multiple business domains:
Projects, Productivity, AI Assistant and Integrations.

We need clear module boundaries without introducing
unnecessary infrastructure complexity.

## Decision

Adopt a Modular Monolith architecture.

## Consequences

### Benefits

- Simplified deployment
- Easier debugging
- Independent domain organization
- Lower infrastructure overhead
- Easier initial development

### Trade-offs

- Requires disciplined module boundaries
- Shared application resources
- Future extraction may require refactoring

## Future Considerations

Evaluate service extraction when independent
scaling or deployment requirements justify it.
