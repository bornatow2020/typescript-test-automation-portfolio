# TypeScript test automation portfolio

![tests](https://github.com/bornatow2020/typescript-test-automation-portfolio/actions/workflows/tests.yml/badge.svg)

Example test automation project in **TypeScript**: web UI tests with
**Playwright Test**, BDD scenarios with **playwright-bdd** and REST API tests with
Playwright's built-in **API testing**, all run in **GitHub Actions** with an HTML report.
New BDD tests are designed with an AI-assisted workflow in **Claude Code** and the
**Playwright MCP** server, with a human review at every step.

Sister projects with the same tests and the same workflow:
[python-test-automation-portfolio](https://github.com/bornatow2020/python-test-automation-portfolio)
(pytest, pytest-bdd, requests) and
[csharp-test-automation-portfolio](https://github.com/bornatow2020/csharp-test-automation-portfolio)
(Playwright for .NET, Reqnroll, RestSharp, NUnit).

The tests run against public demo applications built for practising test automation:

| Area | Application | Tool |
|---|---|---|
| Web UI | [Swag Labs – saucedemo.com](https://www.saucedemo.com) | Playwright Test, playwright-bdd |
| REST API | [restful-booker](https://restful-booker.herokuapp.com/apidoc/index.html) | Playwright `APIRequestContext` |

## What it shows

- Page Object Model (`src/pages/`) with `getByRole` and `getByTestId` locators
  (`testIdAttribute` set to the app's `data-test` attribute)
- BDD: Gherkin feature files (`features/`) turned into Playwright tests by
  playwright-bdd, Cucumber expressions in the steps, shared steps in
  `common.steps.ts`, `Background` and `Scenario Outline`
- Page objects injected into BDD steps as Playwright fixtures (`features/steps/fixtures.ts`)
- API tests on Playwright's `request` fixture, with a small client, a typed test
  data builder, a worker-scoped auth token and a fixture that deletes created data
  (`src/api/`, `tests/api/fixtures.ts`)
- Three Playwright projects (`ui`, `bdd`, `api`), each with its own base URL, and tags
- Data-driven tests with readable titles
- Tests run in parallel; screenshots and traces are kept for failed tests
- Strict TypeScript and ESLint with `eslint-plugin-playwright` (catches missing
  `await`, fixed waits and skipped or focused tests)
- CI pipeline in GitHub Actions: type check, lint, tests, HTML report as an artifact
- AI-assisted test design: Claude Code subagents and the Playwright MCP server
  (see below)

## AI-assisted test design

New BDD features are created with the `/new-feature` command in
[Claude Code](https://code.claude.com). It runs three subagents defined in
`.claude/agents/` and stops for a human decision twice:

```mermaid
flowchart LR
    A["/new-feature product sorting"] --> B["test-designer<br/>explores the app with the Playwright MCP<br/>and writes the .feature file"]
    B --> C{"Human review<br/>of the Gherkin"}
    C -- changes --> B
    C -- approved --> D["test-implementer<br/>page objects and step definitions,<br/>runs the tests until green"]
    D --> E["test-reviewer<br/>read-only review"]
    E --> F["Human review<br/>of the diff, commit"]
```

| Part | File | Role |
|---|---|---|
| Playwright MCP | `.mcp.json` | Gives Claude Code a real browser to explore the app under test |
| test-designer | `.claude/agents/test-designer.md` | Explores the feature and writes declarative Gherkin; writes no code |
| test-implementer | `.claude/agents/test-implementer.md` | Implements page objects and steps; may not change the approved feature file or weaken assertions |
| test-reviewer | `.claude/agents/test-reviewer.md` | Read-only review against a checklist (locators, web-first assertions, awaits, duplicate steps, Gherkin style) |
| Workflow | `.claude/skills/new-feature/SKILL.md` | Runs the stages in order, with the approval gate before implementation |
| Conventions | `CLAUDE.md` | Project rules the agents follow |

The AI is used only while tests are written. The tests themselves are plain
TypeScript: they run without AI and without the MCP server, locally and in CI.

The login and shopping cart scenarios are the same as in the sister projects.

## Project structure

```
.claude/agents/               Claude Code subagents (designer, implementer, reviewer)
.claude/skills/new-feature/   /new-feature workflow
.github/workflows/tests.yml   CI pipeline
features/                     Gherkin feature files
features/steps/               step definitions and page object fixtures
src/api/                      API client and test data builder
src/pages/                    page objects
src/settings.ts               base URLs and demo credentials
tests/api/                    REST API tests and their fixtures
tests/ui/                     plain browser tests
playwright.config.ts          projects, base URLs, reporters, traces
eslint.config.mjs             lint rules, including eslint-plugin-playwright
.mcp.json                     Playwright MCP server for Claude Code
CLAUDE.md                     project conventions for Claude Code
```

## Running the tests locally

Requirements: [Node.js](https://nodejs.org) 20 or newer (an LTS version) and Git.

```powershell
npm ci
npx playwright install chromium
npm test
```

On Windows, run the commands in PowerShell 7 (`pwsh`) or Command Prompt; Windows
PowerShell 5.1 may block the `npx` script with its default execution policy.

Useful options:

```powershell
npm run test:api                                    # API tests only
npm run test:bdd                                    # BDD scenarios only
npx playwright test --project=ui --headed           # watch the browser
npx playwright test --project=ui --debug            # step through with the Playwright Inspector
npx bddgen; npx playwright test --ui                # interactive UI mode
npx playwright test -g "standard user can log in"   # one test by title
npm run report                                      # open the HTML report of the last run
npm run typecheck; npm run lint                     # the same checks as in CI
```

Screenshots and traces of failed tests are saved in `test-results/` and shown in
the HTML report. Base URLs can be changed with the environment variables
`UI_BASE_URL` and `API_BASE_URL`.

## Roadmap

- [x] UI: BDD scenarios for login
- [x] UI: BDD scenarios for the shopping cart
- [ ] UI: sort products by name and price and verify the order
- [ ] UI: end-to-end checkout flow
- [ ] API: update a booking (PUT / PATCH) with a token
- [ ] API: negative tests (missing fields, wrong types, unknown id)
- [ ] API: validate the response schema
- [ ] Visual comparison with `toHaveScreenshot()`
- [ ] Run the UI tests in Firefox and WebKit as extra projects
