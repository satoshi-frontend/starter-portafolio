---
name: api-clean-architecture
description: "Use when: creating or refactoring an integration with an external API (Google Analytics, REST services, storage providers, payment gateways) in the domain, application or infrastructure layers, deciding where interfaces, constants, utilities, mappers, use cases, interactors, repositories or adapters belong, or wiring a presentation hook to consume an application interactor."
---

# API Clean Architecture

Every integration with an external API follows the same layered tree.
Dependency direction is strict: `infrastructure -> application -> domain`.
Presentation never imports infrastructure directly except to compose the
concrete adapter once, in the screen or entry that owns the wiring.

## One export per file

Every `.ts` file holds ONLY its main export. Never declare inside an
adapter, interactor, repository, usecase or mapper file:

- interfaces or type contracts -> they belong to `@domain` (imported).
- constants -> they belong to `@domain/constants` (imported).
- loose helper functions -> they belong to `application/common/utils`.

## Mandatory layer tree

```text
src/app/domain/
	models/            (<api>.models.ts: domain models + DTOs, index.ts)
	interfaces/        (<api>-provider.interface.ts: port, index.ts)
	constants/         (<api>.constants.ts: domain constants, index.ts)
	index.ts           (barrel: models, interfaces, constants)

src/app/application/
	adapter/
		contracts/     (<api>-adapter.contract.ts: abstract adapter class, index.ts)
		index.ts
	repository/
		contracts/     (<api>-repository.contract.ts: abstract repository, index.ts)
		implementations/ (<api>.repository.ts: concrete repository, index.ts)
		index.ts
	usecase/           (<api>.use-case.ts: use case interface, index.ts)
	mappers/           (<api>-event.mapper.ts: domain -> DTO mapper, index.ts)
	interactor/
		contracts/     (<api>-interactor.contract.ts, index.ts)
		implementations/ (<api>.interactor.ts: orchestrates mapper + repository, index.ts)
		index.ts
	common/
		hooks/         (use<Api>.ts: presentation-facing hook, index.ts)
		utils/         (<api>.utils.ts: loose helper functions, index.ts)
		index.ts
	index.ts           (barrel: adapter, common, interactor, mappers, repository, usecase)

src/app/infrastructure/
	adapter/
		implementations/
			<api>/     (<provider>.adapter.ts: concrete adapter, index.ts)
			index.ts
		index.ts
	index.ts
```

## Layer responsibilities

1. **domain**: models, DTOs, the provider port (`interfaces/`) and domain
   constants. Knows nothing about any layer.
2. **application/adapter/contracts**: the ABSTRACT adapter class. Holds the
   shared state machine (initialization, consent) and declares the abstract
   methods each concrete provider implements.
3. **application/repository**: abstract contract in `contracts/`, concrete
   implementation in `implementations/` delegating to the adapter contract.
4. **application/usecase**: the business operations interface.
5. **application/mappers**: transforms domain models into transport DTOs
   (sanitizing, renaming, validating). Returns null for unpublishable data.
6. **application/interactor**: contracts in `contracts/`, orchestration in
   `implementations/`. Injects the repository contract and the mapper.
7. **application/common/hooks**: the presentation-facing hook. Injects the
   repository contract, builds the interactor and exposes consent + tracking
   actions. Configuration values arrive as props.
8. **application/common/utils**: loose helper functions used by adapters or
   interactors (global scope readers, type guards, formatters).
9. **infrastructure/adapter/implementations/<api>**: the concrete adapter.
   Extends the abstract contract and talks to the real provider (gtag.js,
   fetch, SDK). Imports constants/models from `@domain` and helpers from
   `application/common/utils`.

## Import rules

1. **One import per alias**: value and type specifiers merge into ONE
   import using inline `type` (`import { A, type B } from "@application"`).
   Never two import statements from the same module.
2. **Barrel-only alias**: consumers import from the bare alias
   (`@domain`, `@application`, `@infrastructure`); sub-paths like
   `@application/interactor` are forbidden outside the layer's own barrels.
   Inside the same layer, relative sibling paths are allowed
   (`../contracts`, `../../mappers`).
3. **Register the aliases** (bare + sub-path) in `tsconfig.json`,
   `vite.config.ts` and `jest.config.cjs` when creating a layer.
4. **No `import.meta.env` inside the layers**: ts-jest compiles CommonJS
   and it breaks tests. Read environment values in `main.tsx` and inject
   them as props down to the hook.

## Wiring example (Google Analytics)

```bash
# env.example (committed) / .env (gitignored)
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

```tsx
// main.tsx: read env once, inject down
const measurementId = typeof import.meta.env.VITE_GA_MEASUREMENT_ID === "string"
  ? import.meta.env.VITE_GA_MEASUREMENT_ID
  : "";
<App measurementId={measurementId} />

// screen: compose concrete adapter once, consume the hook
const repository = useMemo(
  () => new AnalyticsRepository(new GoogleAnalyticsAdapter()), [],
);
const { grantConsent, trackEvent } = useAnalytics({ measurementId, repository });
```

Environment rules:
1. Every API configuration value lives in a `VITE_*` variable declared in
   `env.example` (committed, with placeholder) and `.env` (gitignored).
2. `main.tsx` reads the variable once and injects it as props; the layers
   never read `import.meta.env`.
3. An empty or missing value must leave the integration inactive, never
   crash the app.

## Quality gates

`npm run type-check`, `npx eslint "src/**/*.{ts,tsx}"`, `npm test` and
`npm run build` must pass. Event names used by presentation are declared
as constants in the presentation module (`core/constants`).
