# **Playwright Web Demo – Updated Notes**

**Project Name:** `playwright-web-demo`\
**Language:** JavaScript\
**Framework:** Playwright Test

These notes are structured for beginners learning Playwright Automation Testing.

## **1. Pre-requisites (Pre-Setup)**

Install the following tools before starting:

1. **Node.js** – JavaScript runtime environment.
2. **Visual Studio Code (VS Code)** – Code editor.
3. **VS Code Playwright extension** – Optional, useful for running and debugging tests.

Verify Node.js and npm installation:

```bash
node -v
npm -v
```

## **2. Playwright Installation**

Open VS Code terminal and execute:

```bash
npm init playwright@latest
```

During installation, select:

| Configuration               | Selection  |
| --------------------------- | ---------- |
| Language                    | JavaScript |
| Tests folder                | tests      |
| Add GitHub Actions workflow | Optional   |
| Install Playwright browsers | Yes        |

This initializes a Playwright project and installs the required dependencies and browser binaries.

## **3. Default Project Structure**

```plaintext
playwright-web-demo/
│
├── tests/
│   └── example.spec.js
│
├── playwright-report/
├── test-results/
│
├── node_modules/
├── package.json
├── package-lock.json
└── playwright.config.js
```

**Important files:**

- `tests/` – Stores test files.
- `example.spec.js` – Contains Playwright test cases.
- `playwright.config.js` – Stores Playwright configuration.
- `package.json` – Stores project dependencies and scripts.
- `playwright-report/` – Stores HTML test reports.
- `test-results/` – Stores test execution results and artifacts.

## **4. Execute Playwright Tests**

**A. UI Mode**

```bash
npx playwright test --ui
```

- Opens the interactive Playwright UI.
- Allows you to run tests individually.
- Provides debugging and execution details.
- Displays test results interactively.

**B. Headless Mode**

```bash
npx playwright test
```

- Executes tests without displaying the browser UI.
- This is the default execution mode.
- Commonly used in CI/CD pipelines.

**C. Headed Mode**

```bash
npx playwright test --headed
```

- Executes tests with the browser visible.
- Useful for observing browser actions during execution.

**D. HTML Report**

```bash
npx playwright show-report
```

- Opens the HTML test report in the browser.
- Displays passed, failed, and skipped tests.
- Shows execution details and available attachments.

## **5. Understanding Playwright Test Syntax**

Example:

```javascript
import { test, expect } from '@playwright/test';

test('Verify Playwright homepage title', async ({ page }) => {

    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/);

});
```

### **Explanation of each component**

| Component       | Meaning                                           |
| --------------- | ------------------------------------------------- |
| `import`        | Imports required functions or modules.            |
| `test`          | Defines an individual test case.                  |
| `expect`        | Performs assertions to validate expected results. |
| `async`         | Declares an asynchronous function.                |
| `await`         | Waits for a Promise-based operation to complete.  |
| `page`          | Browser page fixture provided by Playwright.      |
| `goto()`        | Navigates to a specified URL.                     |
| `toHaveTitle()` | Validates the browser page title.                 |

### **6. Understanding the Test Function**

```javascript
test('Test Case Title', async ({ page }) => {

    // Test steps

});
```

The `test()` function accepts two main arguments:

1. **Test Case Title:** Describes what the test validates.
2. **Callback Function:** Contains the test steps and validations.

The callback function receives fixtures such as `page`.

### **7. Important Concepts**

**1. Page**

- `page` is a Playwright Page object.
- Represents a single browser tab or page.
- Used to interact with web elements.

**2. Async**

- Declares an asynchronous function.
- Allows asynchronous operations to be handled using `await`.

**3. Await**

- Waits for a Promise to settle before continuing.
- Helps execute asynchronous browser operations in the correct sequence.

**4. Expect**

- Used for assertions.
- Validates actual application behavior against expected results.
- Supports auto-retrying web assertions.

**5. Import**

- Makes required modules and functions available in the test file.
- Example: `import { test, expect } from '@playwright/test';`

## **8. Important Points to Remember**

- Playwright Test supports JavaScript and TypeScript.
- `.spec.js` is a commonly used JavaScript test filename convention.
- `@playwright/test` is the package used for Playwright Test.
- Tests run in headless mode by default.
- Playwright supports Chromium, Firefox and WebKit.
- Each test gets an isolated browser context by default.
- Playwright automatically performs actionability checks before actions such as clicking.
- Use web-first assertions for reliable validations.

## **9. Quick Command Reference**

| Purpose            | Command                                     |
| ------------------ | ------------------------------------------- |
| Install Playwright | `npm init playwright@latest`                |
| UI Mode            | `npx playwright test --ui`                  |
| Headless Mode      | `npx playwright test`                       |
| Headed Mode        | `npx playwright test --headed`              |
| Run specific file  | `npx playwright test tests/example.spec.js` |
| Debug Mode         | `npx playwright test --debug`               |
| HTML Report        | `npx playwright show-report`                |
| Check version      | `npx playwright --version`                  |

## **10. Official Documentation**

Use these official Playwright resources for further learning:

- [Installation and Getting Started](https://playwright.dev/docs/intro?utm_source=chatgpt.com)
- [Writing Tests](https://playwright.dev/docs/writing-tests?utm_source=chatgpt.com)
- [Running and Debugging Tests](https://playwright.dev/docs/running-tests?utm_source=chatgpt.com)
- [Playwright UI Mode](https://playwright.dev/docs/test-ui-mode?utm_source=chatgpt.com)
- [HTML Reporters](https://playwright.dev/docs/test-reporters?utm_source=chatgpt.com)
- [Playwright CLI Commands](https://playwright.dev/docs/test-cli?utm_source=chatgpt.com)

**Recommended next topic:** Playwright Locators – `getByRole()`, `getByText()`, `getByLabel()`, `getByPlaceholder()`, `locator()` and CSS selectors, with practical examples from a QA tester's perspective.