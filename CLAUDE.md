# TypeScript test automation portfolio

Personal portfolio project: UI tests with Playwright Test in TypeScript, BDD
scenarios with playwright-bdd and REST API tests with Playwright's API testing,
run in GitHub Actions. Sister project of python-test-automation-portfolio and
csharp-test-automation-portfolio, with the same tests and the same AI-assisted
workflow.

It is not related to any employer or client. Never add code, names, URLs or data
from work projects; use only the public demo apps listed in README.md.

## How I want to work with Claude

- I am an experienced test automation engineer in C# (Playwright for .NET,
  SpecFlow, RestSharp, Selenium) and Java, and I know JavaScript. I am learning
  TypeScript and the Playwright Test runner. When a TypeScript or Playwright Test
  idiom is new (fixtures, projects, types), explain it briefly and compare it with
  the C# equivalent.
- Keep changes small and explain each one. Do not rewrite files I did not ask
  you to change.
- Answer in English unless I write in another language.

## Project layout and conventions

- `src/pages/` page objects, `src/api/` API client and test data builder,
  `src/settings.ts` base URLs and demo credentials.
- `tests/ui/` plain browser tests, `tests/api/` API tests with their fixtures in
  `tests/api/fixtures.ts`.
- `features/` Gherkin, `features/steps/` playwright-bdd step definitions, page
  object fixtures in `features/steps/fixtures.ts`.
- `playwright.config.ts` defines three projects: `ui`, `bdd` and `api`. The base
  URL comes from the project, so page objects and the API client use relative paths.
- Every `test.describe` has a tag (`{ tag: '@ui' }` or `{ tag: '@api' }`);
  feature files are tagged `@ui @bdd`.
- UI assertions use Playwright's web-first `expect()` (auto-waiting); API tests
  assert on `response.status()` and the parsed JSON.
- Tests that create data register it in a fixture that cleans up after the test.
- Strict TypeScript; `npm run typecheck` and `npm run lint` must pass.
- Test titles describe the behaviour in plain words (`standard user can log in`).

## Commands (from the repository root)

- Install: `npm ci` then `npx playwright install chromium`
- All tests: `npm test` (generates the BDD tests with `bddgen`, then runs Playwright)
- One project: `npm run test:ui`, `npm run test:bdd`, `npm run test:api`
- With a visible browser: `npx playwright test --project=ui --headed`
- Step through a test: `npx playwright test --project=ui --debug`
- Interactive UI mode: `npx bddgen && npx playwright test --ui`
- HTML report of the last run: `npm run report`
- Checks: `npm run typecheck` and `npm run lint`

All code, comments, Gherkin scenarios, test names and commit messages must be in English.

## BDD tests and the agent workflow

- Feature files live in `features/<area>.feature` (kebab-case), tagged `@ui @bdd`;
  step definitions in `features/steps/<area>.steps.ts`.
- `npx bddgen` turns the feature files into Playwright tests in `.features-gen/`.
  Never edit or commit that folder.
- Step texts are global, and `Given`, `When` and `Then` match any keyword: a step
  text may be defined only once in the project. Steps used by more than one
  feature live in `features/steps/common.steps.ts`.
- Step definitions use Cucumber expressions (`{string}`, `{int}`), not regular expressions.
- Steps get page objects as fixtures (`async ({ cartPage }, product: string) => ...`);
  add new page objects to `features/steps/fixtures.ts`.
- Gherkin uses declarative business language; no selectors or UI details in steps.
- Locator priority in page objects: `getByRole`, then `getByTestId` (the
  `data-test` attribute), then other CSS. No XPath.
- `/new-feature <feature>` runs the agent workflow: test-designer, my approval
  of the feature file, test-implementer, test-reviewer. I review the Gherkin
  before implementation and the diff before committing.
- The Playwright MCP is used only to explore the app while designing tests.
  Tests never depend on it; they run with plain `npm test` locally and in CI.
