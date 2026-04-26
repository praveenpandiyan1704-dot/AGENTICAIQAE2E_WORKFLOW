# SauceDemo Checkout Test Plan

## User Story Summary
As a customer, I want to complete my purchase through a checkout process so that I can order products online.

## Application
- URL: https://www.saucedemo.com
- Credentials: standard_user / secret_sauce

## Acceptance Criteria
- AC1: Cart Review
- AC2: Checkout Information Entry
- AC3: Order Overview
- AC4: Order Completion
- AC5: Error Handling

## Test Scope
- Login and add items to cart
- Review cart contents and totals
- Validate checkout information form behavior
- Verify checkout overview and order summary
- Confirm successful order completion and return to products
- Validate cancel behavior and cart persistence
- Note invalid-data handling behavior for checkout inputs
- Automate tests across Chromium, Firefox, and WebKit

## Test Data
- Username: standard_user
- Password: secret_sauce
- First Name: Test
- Last Name: User
- Zip/Postal Code: 90210
- Invalid Zip: !@#
- Cart Items: Sauce Labs Backpack, Sauce Labs Bike Light

## Test Scenarios

### TC-01: Cart review and navigation to checkout
1. Navigate to https://www.saucedemo.com
2. Log in with valid credentials
3. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart
4. Click the cart icon
5. Verify both items appear with name, description, price, and quantity
6. Verify the cart total is displayed
7. Click Checkout
8. Verify the checkout information page loads with First Name, Last Name, Zip/Postal Code fields

Expected Results:
- Items present in cart
- Total price visible
- Checkout information form is shown

### TC-02: Checkout information form validation
1. Start from a populated cart
2. Navigate to Checkout
3. Click Continue with all fields blank
4. Verify an error message indicates the first required field
5. Fill First Name only and click Continue
6. Verify an error message indicates the missing required field(s)

Expected Results:
- Required field validation prevents progress
- Clear error messages shown for missing inputs

### TC-03: Order overview and finish happy path
1. Start from a populated cart
2. Navigate to Checkout
3. Fill valid customer information (Test User, 90210)
4. Click Continue
5. Verify order overview page shows item summary, payment, shipping, subtotal, tax, and total
6. Click Finish
7. Verify order confirmation page shows success message and Back Home button
8. Click Back Home and verify user returns to products page

Expected Results:
- Order overview contains accurate summary
- Success message appears after finishing order
- Back Home returns to inventory page

### TC-04: Cancel during checkout overview
1. Start from a populated cart
2. Navigate to Checkout and complete the information form
3. Click Continue to reach overview
4. Click Cancel
5. Verify the user returns to the cart page with items preserved

Expected Results:
- Checkout cancellation returns to cart
- Cart contents remain available

### TC-05: Order completion clears cart
1. Complete a full checkout flow and finish the order
2. Click Back Home
3. Open the cart
4. Verify the cart is empty

Expected Results:
- Cart is cleared after order completion

### TC-06: Invalid data handling (exploratory)
1. Start checkout with a populated cart
2. Enter invalid characters in the Zip/Postal Code field
3. Click Continue
4. Observe validation behavior

Expected Results:
- Application should show validation errors for invalid input, or document that only empty-field validation exists

## Manual Exploratory Testing
- Verify that form validation messages are consistent and visible
- Check checkout and confirmation navigation flow
- Observe UI behavior for cancel and back navigation
- Review any accessibility or layout issues on the checkout pages
- Note responsiveness at desktop and mobile widths

## Automation Notes
- Use stable selectors such as `data-test` attributes
- Use Playwright `expect` assertions for visibility and navigation
- Capture screenshots for failed steps when possible

## Test Artifacts
- Automated tests in `tests/saucedemo-checkout/checkout.spec.ts`
- Manual findings and report in `test-results/SCRUM-101-checkout-test-report.md`
