STEP 1: Read User Story

Prompt:

I need to start a new testing workflow. Please read the user story from the file:

user-stories/SCRUM-101-ecommerce-checkout.md

Summarize the key requirements, acceptance criteria, and testing scope.

Expected Output:
Summary of the user story
List of acceptance criteria
Application URL and test credentials
Key features to test
STEP 2: Create Test Plan

Based on the user story SCRUM-101 that we just reviewed, use the playwright-test-planner agent to:

Read the application URL and test credentials from the user story
Explore the application and understand all workflows mentioned in the acceptance criteria
Create a comprehensive test plan that covers all acceptance criteria including:
Happy path scenarios
Negative scenarios (validation errors, empty fields, invalid data)
Edge cases and boundary conditions
Navigation flow tests
UI element validation
Save the test plan as:
specs/saucedemo-checkout-test-plan.md

Ensure each test scenario includes:

Clear test case title
Detailed step-by-step instructions
Expected results for each step
Test data requirements
Expected Output:
Complete test plan markdown file saved to specs/
Organized test scenarios with clear structure
Browser exploration screenshots (if needed)
STEP 3: Perform Exploratory Testing

Prompt:

Now I need to perform manual exploratory testing using Playwright MCP browser tools.

Please read the test plan from:
specs/saucedemo-checkout-test-plan.md

Then execute the test scenarios defined in that plan:

Use Playwright browser tools to manually execute each test scenario from the plan
Follow the step-by-step instructions in each test case
Verify expected results match actual results
Take screenshots at key steps and error states
Document your findings:
Test execution results for each scenario
Any UI inconsistencies or unexpected behaviors
Missing validations or bugs discovered
Screenshots as evidence
Expected Output:
Manual test execution results
Screenshots of the application at various states
List of observations and findings
Any issues discovered during exploration
STEP 4: Generate Automation Scripts

Prompt:

Now I need to create automated test scripts using the playwright-test-generator agent.

Please review:

Test plan from: specs/saucedemo-checkout-test-plan.md (for test scenarios and steps)
Exploratory testing results from Step 3 (for actual element selectors and UI insights)

Using insights from the manual exploratory testing:

Leverage the element selectors and locators that were successfully used in Step 3
Use stable element properties (IDs, data attributes, roles) discovered during exploration
Apply wait strategies and UI behaviors observed during manual testing
Incorporate any workarounds for UI quirks discovered

Generate Playwright JavaScript automation scripts:

Create scripts for each test scenario from the test plan
Organize scripts into appropriate test suite files in:
tests/saucedemo-checkout/
Use the test case names and steps from the test plan
Use reliable selectors and strategies from exploratory testing
Requirements for all scripts:
Follow Playwright best practices
Include proper assertions using expect()
Use descriptive test names matching the format in the test plan
Use robust element selectors discovered during manual testing
Add comments for complex steps
Use proper wait strategies based on actual application behavior
Add proper test hooks (beforeEach, afterEach)
Configure for multiple browsers (Chrome, Firefox, Safari)

After generating the scripts, run the tests to verify they pass.

STEP 5: Execute and Heal Automation Tests

Prompt:

Now I need to execute the generated automation scripts and heal any failures using the playwright-test-healer agent.

Run all automation scripts in:
tests/saucedemo-checkout/
Identify any failing tests
For each failing test, use the playwright-test-healer agent to:
Analyze the failure (selector issues, timing issues, assertion failures)
Auto-heal the test by fixing selectors, adding waits, or adjusting assertions
Update the test script with the fixes
Re-run the healed tests to verify they pass
Repeat the heal process until all tests are stable and passing
Document:
Initial test results (pass/fail count)
Healing activities performed
Final test results after healing
Any tests that couldn't be auto-healed
Expected Output:
All automation tests executed
Failing tests identified and healed
Updated test scripts
Final stable execution results
Summary of healing activities
STEP 6: Create Test Report

Prompt:

Now I need to create a comprehensive test execution report based on manual testing, automation execution, and healing activities.

Please compile results from:

Step 3: Manual exploratory testing results
Step 4: Generated automation scripts
Step 5: Automated test execution and healing results

Structure the report as:
test-results/SCRUM-101-checkout-test-report.md

Include:

1. Executive Summary
Total test cases planned
Test cases executed (manual + automated)
Overall Pass/Fail/Blocked status
2. Manual Test Results
Results from Step 3 exploratory testing
Screenshots and observations
Issues found
3. Automated Test Results
Initial results
Healing activities
Final execution results
Pass/Fail count
4. Defects Log

For each defect:

Bug ID
Severity
Title & Description
Steps to Reproduce
Expected vs Actual
Screenshots
Environment
5. Test Coverage Analysis
Acceptance criteria coverage
Manual vs automation coverage
Gaps
6. Summary and Recommendations
Quality assessment
Risk areas
Next steps
Expected Output:
Complete test report
PASS/FAIL status
Detailed bug reports
Coverage analysis
STEP 7: Commit to Git Repository

Now I need to commit all the test artifacts to the Git repository using the GitHub MCP agent.

Git Repository URL:
https://github.com/praveenpandiyan1704-dot/AGENTICAIQAE2E_WORKFLOW.git

Please perform the following Git operations:

Initialize Git repository if not already initialized
Stage all files in the workspace (all new and modified files)
Create a commit with the message:
"feat(tests): Add complete test suite for SCRUM-101 checkout workflow

Add user story documentation

Add comprehensive test plan with all scenarios

Add test execution report with results

Add automated test scripts for checkout process

Include validation, navigation, and edge case tests

Resolves SCRUM-101"

Push all changes to the Git repository
Provide a summary of what was committed
Complete Workflow Execution (Single Combined Prompt)

I want to demonstrate a complete end-to-end QA workflow using natural language and MCP servers.

STEP 1: Read user story
STEP 2: Create test plan
STEP 3: Perform exploratory testing
STEP 4: Generate automation scripts
STEP 5: Execute and heal tests
STEP 6: Create report
STEP 7: Commit to Git

Execute this complete workflow and provide status updates after each step.