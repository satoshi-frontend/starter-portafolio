---
name: module-structure
description: "Use when: creating or refactoring a feature module in the presentation layer of this scaffold, adding a new page or section, writing or moving tests, or deciding where constants, data, hooks, interfaces, types, utils, components, layout and test files belong."
---

# Module Structure

Every feature module under `src/app/presentation/` follows the same tree, and
every test lives centralized under `src/test/` mirroring `src/`. Apply both
before writing any file of a new module.

## Mandatory module tree

```text
src/app/presentation/<module>/
	index.ts            (barrel: re-exports core, page, ui)
	core/               (logic without JSX, except hero-style helpers)
		constants/      (module constants: <module>.constants.ts + index.ts)
		data/           (static catalogs: <name>.data.ts + index.ts)
		hooks/          (React hooks: use<Name>.ts + index.ts)
		interface/      (domain shapes: <module>.interface.ts + index.ts)
		types/          (module types: <module>.types.ts + index.ts)
		utils/          (pure helpers: <name>.utils.ts(x) + index.ts)
		index.ts        (barrel: constants, data, hooks, interface, types, utils)
	page/               (screen composition)
		<module>-screen.tsx  (composes ui sections, owns shared state)
		index.ts
	ui/                 (presentation only)
		components/     (one folder per section: <Name>Section.tsx + index.ts)
		layout/         (SiteHeader.tsx, SiteFooter.tsx + index.ts)
		index.ts        (barrel: components, layout)
```

## One export per file (all layers)

Every `.ts`/`.tsx` file holds ONLY its main export. This applies to the
presentation layers too:

- **page/<module>-screen.tsx**: ONLY the screen component function. No
  handlers, no useEffect blocks with business logic, no inline data arrays,
  no interfaces, no constants, no helper functions. State composition and
  handlers live in a screen hook (`core/hooks/use<Module>Screen.ts`);
  static data lives in `core/data`; prop types live in `core/types`.
- **ui/components/**: ONLY the section component. Interfaces, constants and
  helpers go to `core/types`, `core/constants` and `core/utils`; static
  catalogs with icons go to `core/data`. The component imports them through
  the module barrel and holds nothing else but its function.
- **core/hooks/**: ONLY the hook function. Its result/props interfaces go
  to `core/types`; its constants go to `core/constants`.
- Interfaces, constants and loose functions declared inside a component,
  hook, page or screen file are forbidden: move them to the `core/` folder
  where they belong and import them through the module barrel.

## Mandatory layer tree for external APIs (Clean Architecture)

When creating an integration with an external API (e.g. Google Analytics),
follow the dedicated skill `.github/skills/api-clean-architecture/SKILL.md`.
Summary: dependency direction `infrastructure -> application -> domain`;
every `.ts` file holds ONLY its main export (interfaces/contracts and
constants live in `@domain`, loose helpers in `application/common/utils`);
one import per alias with inline `type`; configuration values are injected
from `main.tsx` as props (never `import.meta.env` inside the layers).

## Mandatory test tree (centralized, mirrors src/)

```text
src/test/
	helpers/            (environment helpers: matchMedia, storage reset)
	mocks/              (shared mocks: satoshi-rc-ui.mock.tsx + index.ts)
	setup/              (per-suite global setup if needed)
	app/                (mirrors src/app/)
		presentation/<module>/
			core/hooks/<name>.test.ts
			core/utils/<name>.test.ts(x)
			page/<module>-screen.test.tsx
	assets/             (mirrors src/assets/)
```

## Rules

1. **Barrels everywhere**: every module folder has an `index.ts`; components
   are re-exported with an explicit name (`export { HeroSection } from ...`).
2. **Barrel-only module alias, one import per file**: each module gets one
   alias `@<module>` registered in `tsconfig.json`, `vite.config.ts` and
   `jest.config.cjs` (e.g. `@portafolio` -> the module barrel `index.ts`).
   Consumers import named exports from the bare alias; never with sub-paths
   (`@portafolio/core/...` is forbidden) and never with two statements: value
   and type specifiers merge into ONE import using inline `type`
   (`import { A, type B } from "@portafolio"`). The module barrels must
   re-export everything public. Shared code uses `@assets/...`, `@i18n/...`,
   `@/test/...`. Only barrels may use sibling-relative paths (`./X`).
3. **Import direction**: `page -> ui -> core`; `ui` never imports from `page`;
   `core` never imports from `ui` or `page`.
4. **State ownership**: shared state (carousel, forms) lives in hooks inside
   `core/hooks`; the screen in `page/` composes and passes it down via props.
5. **One export per file (all layers)**: every `.ts`/`.tsx` holds ONLY its
   main export. The screen in `page/` is just the component function
   (handlers, effects and data live in `core/hooks/use<Module>Screen` and
   `core/data`); components in `ui/` are just the component function
   (interfaces, constants, catalogs and helpers live in `core/types`,
   `core/constants`, `core/data` and `core/utils`); hooks hold only the hook
   function (their types live in `core/types`). Never declare interfaces,
   types, constants or loose functions inside a component, hook, page or
   screen file: move them to the `core/` folder where they belong and import
   them through the module barrel with inline `type`.
6. **Types**: prop interfaces live in `core/types` (`SectionProps` base with
   `t: Translate`); data shapes live in `core/interface`.
7. **Data**: translation keys and static catalogs live in `core/data`; never
   inline them in components.
8. **Tests centralized**: no test next to the source. A test of
   `src/app/presentation/<module>/core/hooks/useX.ts` lives at
   `src/test/app/presentation/<module>/core/hooks/useX.test.ts`. Import the
   code under test with aliases and shared mocks from `@/test/mocks`.
9. **Mock registration order**: call the mock helper BEFORE importing the
   module under test (helper calls are not hoisted like literal `jest.mock`).
10. **App.tsx stays thin**: it only resolves `useLanguage()` and renders the
    module screen; all markup belongs to the module.
11. **Quality gates**: `npm run type-check`, `npm run lint:check`,
    `npm test` and `npm run build` must pass; run
    `npm run validate:translations` after touching locale keys.
11. **Bash only for shell commands** (Git Bash on Windows, Bash on Linux):
    never Windows CMD, PowerShell, `.bat`/`.cmd` scripts, or their exclusive
    syntax; if a command fails, diagnose and fix it in Bash. Prefer `npm`
    over Windows-only executables such as `npm.cmd`.
12. **Dependencies install with `npm install`** (never `npm ci`): this repo
    does not commit `package-lock.json` (it is gitignored), so `npm ci` fails
    without a lockfile. Never commit, regenerate, or restore
    `package-lock.json`.
