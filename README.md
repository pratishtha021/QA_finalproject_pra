# QA_finalproject_pra

Final course completion project for Software Quality Assurance and Test Automation.

- **Student:** Pratishtha Dhakal
- **Mentor:** Keshav Poudel
- **Main application:** [Automation Exercise](https://automationexercise.com/)
- **API and performance practice:** [ReqRes](https://reqres.in)

## Project overview

The project tests the main shopping journeys of Automation Exercise: registration, login, products, search, cart, checkout and payment. It contains manual testing documents, API testing with Postman, a small performance test with JMeter, and UI, API and hybrid automation with Playwright.

## Results

| Activity | Result |
|---|---|
| Manual testing | 31 test cases: 27 passed, 4 failed |
| Defects | 4 (BUG_001 to BUG_004), all open |
| Postman (ReqRes) | 13 requests, 26 assertions: 24 passed, 2 failed |
| JMeter (ReqRes) | 34 requests, 0% errors, average 236 ms |
| UI automation | 72 runs (24 tests on 3 browsers): 68 passed, 4 flaky, 0 failed |
| API and hybrid automation | 16 passed, 0 failed |

The 68 passed UI runs include 12 expected failures: the 4 known bug tests on each of the 3 browsers.

## Known defects

| Bug | Summary |
|---|---|
| BUG_001 | Cart accepts quantity 0 |
| BUG_002 | Cart accepts a negative quantity and shows a negative total |
| BUG_003 | Order is placed with invalid card details |
| BUG_004 | Order can be placed with an empty cart through /checkout |

## Folder structure

    documentation/   test plan, scenarios, test cases and RTM, bug report, execution reports
    postman/         collection and environment (no keys)
    jmeter/          JMeter test plan
    automation/
      ui-tests/      UI tests
      api-tests/     API tests
      hybrid-tests/  tests using both the API and the website
      pages/         page objects
      services/      API requests
      fixtures/      temporary account setup and cleanup
      test-data/     made-up test data
    evidence/        screenshots and JMeter results

## Installation

Needs Node.js (tested with 22.17.0).

    cd automation
    npm ci
    npx playwright install

Create a file named `.env` inside `automation/`, using your own Automation Exercise test account:

    TEST_EMAIL=your-test-email
    TEST_PASSWORD="your-test-password"

`.env` is listed in `.gitignore` and must not be committed.

## Running the tests

Run these inside `automation/`:

| Command | What it runs |
|---|---|
| `npx playwright test` | Everything |
| `npx playwright test ui-tests` | UI tests on Chromium, Firefox and WebKit |
| `npx playwright test api-tests` | API tests |
| `npx playwright test hybrid-tests` | Hybrid tests |
| `npx playwright show-report` | Opens the HTML report |

The HTML report and traces can record typed passwords, so they are not uploaded.

### Quick run

API and hybrid tests:

    cd ~/Desktop/QA_finalproject_pra/automation
    npx playwright test api-tests hybrid-tests

Cart tests with the browser window visible:

    npx playwright test cart --project=chromium --headed

Open the report of the last run (press Control + C to close it):

    npx playwright show-report

## Postman

Import `postman/api-collection.json` and `postman/environment.json`, then add your own ReqRes keys to `apiKey` and `publicKey` in Postman. Do not commit the keys.

## JMeter

Tested with Apache JMeter 5.6.3. Run from the project folder, with your ReqRes public key in the `KEY` variable:

    jmeter -n -t jmeter/performance-test.jmx -JapiKey="$KEY" -l my-results.jtl

Keep the load small. Do not run stress tests against the public service.

### JMeter window

To open the test plan in the JMeter window, run these one line at a time:

    cd ~/Desktop/QA_finalproject_pra
    printf "Paste public key: "; read -s KEY; echo
    KEY="${KEY##* }"
    jmeter -t jmeter/performance-test.jmx -JapiKey="$KEY"

Paste the ReqRes public key at the prompt and press Enter (it stays hidden). Click the green Start button, wait about one minute, then open Summary Report or View Results Tree.

The key is not saved in the project. The request headers in View Results Tree show it, so they should not be shared.

## Reports and documents

- [Test Plan](documentation/test-plan/TestPlan_pra.pdf)
- [Test Scenarios](documentation/test-scenarios/QA_finalproject_pra_Test_Scenarios.xlsx)
- [Test Cases and RTM](documentation/test-cases/testcases_RTM.pdf)
- [Bug Report](documentation/bug-reports/Bug_Report_pra.pdf)
- [Test Execution Report](documentation/execution-reports/QA_Test_Execution_Report.pdf)
- [API Test Report (Postman)](documentation/execution-reports/API_Test_Report.pdf)
- [Performance Test Report](documentation/execution-reports/Performance_Test_Report.pdf)
- [UI Automation Report](documentation/execution-reports/UI_Automation_Report.pdf)
- [API Automation and Hybrid Testing Report](documentation/execution-reports/API_Automation_Report.pdf)
- [Screenshots](evidence/screenshots)
