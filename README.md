# ShopHub Pro – UI Automation Framework (Playwright)

## 📌 Objective

End-to-end UI automation framework built using Playwright (JavaScript) to validate login functionality of ShopHub Pro e-commerce application.

## 🧰 Tech Stack

* Playwright with JavaScript
* Page Object Model (POM)
* Data Driven Testing (JSON)
* Playwright Test Runner

## 📂 Project Structure

pages/ → Page Object files
tests/ → Test cases
test-data/ → Login test data
config/ → Environment config
playwright.config.js → Playwright configuration

## ✅ Test Coverage

* Login with multiple input combinations
* Positive login scenarios
* Negative login scenarios
* Error message validation
* Cross-browser testing (Chromium, Firefox, WebKit)

## ⚙️ Execution

Run all tests:
npx playwright test

Run in headed mode:
npx playwright test --headed

Run specific browser:
npx playwright test --project=Chromium

## 📊 Reporting

* HTML reports generated after execution
* Screenshots captured on failure
* Video recording for failed tests

To view report:
npx playwright show-report

## 🚀 Features Implemented

* Page Object Model (POM)
* Data-driven testing
* Auto waiting (no hard waits)
* Parallel execution
* Headless & headed execution
* Cross-browser execution

## 👤 Author

QA Automation Assignment Submission