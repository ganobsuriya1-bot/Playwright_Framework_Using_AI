## `playwright.yml`

### Header and workflow name

- **Line 1:** Documentation comment telling users how to start the workflow manually.
- **Line 2:** Completes the manual-run instructions.
- **Line 3:** Names the workflow **“🎭 Playwright Tests”**, as displayed in GitHub Actions.
- **Line 4:** Blank line for readability.

### Triggers

- **Line 5:** Starts the `on` section, which defines when the workflow runs.
- **Line 6:** Enables execution when code is pushed.
- **Line 7:** Runs only for pushes targeting the `master` branch.
- **Line 8:** Enables execution for pull requests.
- **Line 9:** Runs only for pull requests targeting `master`.
- **Line 10:** Enables manual execution through GitHub’s **Actions** page.
- **Line 11:** Starts the workflow input configuration.
- **Line 12:** Defines a parameter named `test_suite`.
- **Line 13:** Sets the label displayed for this parameter.
- **Line 14:** Defines it as a selectable-choice field.
- **Line 15:** Begins the available test-suite choices.
- **Lines 16–22:** Provide the suites: `test:master`, `test:sanity`, `test:regression`, `test:e2e`, `test:api`, `test:web`, and `test:datadriven`.
- **Line 23:** Makes `test:e2e` the default suite.
- **Line 24:** Defines a parameter named `browser`.
- **Line 25:** Sets its description.
- **Line 26:** Defines it as a selectable-choice field.
- **Line 27:** Begins the browser options.
- **Lines 28–30:** Provide Chromium, Firefox, and WebKit as choices.
- **Line 31:** Makes Chromium the default browser.
- **Line 32:** Defines a parameter named `mode`.
- **Line 33:** Sets its description.
- **Line 34:** Defines it as a selectable-choice field.
- **Line 35:** Begins the run-mode options.
- **Lines 36–37:** Allow **headed** or **headless** execution.
- **Line 38:** Makes headless execution the default.
- **Line 39:** Blank line.

### Test job

- **Line 40:** Starts the jobs section.
- **Line 41:** Defines a job named `test`.
- **Line 42:** Stops the job if it runs longer than 60 minutes.
- **Line 43:** Runs the job on a GitHub-hosted Windows runner.
- **Line 44:** Starts the job’s sequence of steps.

### Checkout and Node setup

- **Line 45:** Labels the checkout step.
- **Line 46:** Uses GitHub’s official checkout action to download repository files into the runner.
- **Line 47:** Blank line.
- **Line 48:** Labels the Node.js setup step.
- **Line 49:** Uses GitHub’s official Node.js setup action.
- **Line 50:** Begins action-specific configuration.
- **Line 51:** Uses the latest Node.js Long-Term Support release.

### Dependencies and environment

- **Line 53:** Labels the dependency-installation step.
- **Line 54:** Runs `npm ci`, installing exactly the versions recorded in `package-lock.json`.
- **Line 56:** Labels the browser-installation step.
- **Line 57:** Installs Playwright browser binaries and required operating-system dependencies.
- **Line 59:** Labels the environment-file step.
- **Line 60:** Copies `.env.example` to `.env` on the runner.
- **Line 61:** Blank line.

### Running the tests

- **Line 62:** Labels the test step.
- **Line 63:** Uses a PowerShell multiline `run` block.
- **Line 64:** Reads the manually selected suite, or falls back to `test:e2e` for push and pull-request events.
- **Line 65:** Reads the selected browser, or falls back to Chromium.
- **Line 66:** Reads the selected mode, or falls back to headless.
- **Line 67:** Removes the `test:` prefix; for example, `test:e2e` becomes `e2e`.
- **Line 68:** Builds the Playwright project flag, such as `--project=chromium`.
- **Line 69:** Adds `--headed` when headed mode is selected; otherwise it supplies an empty string.
- **Line 70:** Runs Playwright tests matching `@e2e`-style tags, using the selected browser and mode. It uses the dot reporter and writes test output under `test-results`.
- **Line 71:** Begins environment variables for this step.
- **Line 72:** Sets `CI=1`, which enables Playwright’s continuous-integration behavior.
- **Line 73:** Blank line.

### Artifact uploads

- **Line 74:** Labels the HTML-report upload.
- **Line 75:** Ensures this step runs even if earlier tests fail.
- **Line 76:** Uses GitHub’s official artifact-upload action.
- **Line 77:** Begins action configuration.
- **Line 78:** Names the uploaded artifact `playwright-report`.
- **Line 79:** Uploads files from the `reports/` directory.
- **Line 80:** Keeps the artifact for 30 days.
- **Line 81:** Blank line.
- **Line 82:** Labels the Allure-results upload.
- **Line 83:** Ensures the upload runs regardless of test success or failure.
- **Line 84:** Uses GitHub’s artifact-upload action.
- **Line 85:** Begins action configuration.
- **Line 86:** Names the uploaded artifact `allure-results`.
- **Line 87:** Uploads files from `allure-results/`.
- **Line 88:** Retains that artifact for 30 days.

One important dependency: the tagged-suite names such as `@e2e`, `@api`, or `@regression` must match Playwright test tags in the repository.