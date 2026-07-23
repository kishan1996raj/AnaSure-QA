# KRT Login Flow Test Plan

This file mirrors `KRT-Loginflow-Testplan.md` for compatibility with prompt references.

See `KRT-Loginflow-Testplan.md` for the complete test plan.
# KRT Login Flow Test Plan

## Overview
This test plan covers the KRT login and dashboard navigation workflow described in SCRUM-101. It validates login page rendering, mandatory field validation, navigation behavior, error handling, and protected dashboard access.

## Application Details
- Base URL: https://krtapp.knowledgerealtytrust.com
- Login URL: https://krtapp.knowledgerealtytrust.com/auth/login
- Dashboard URL: https://krtapp.knowledgerealtytrust.com/main/dashboard/

## Test Data
- Invalid email: invalid@example.com
- Invalid password: BadPassword123
- Valid credentials: use `KRT_LOGIN_EMAIL`, `KRT_LOGIN_MOBILE`, and `KRT_LOGIN_PASSWORD` environment variables if available.

## Test Cases

### TC-01: Verify login page elements
Steps:
1. Navigate to the login URL.
2. Verify the title and URL.
3. Confirm the presence of branding, heading, email/mobile field, password field, visibility toggle, forgot password link, login button, Terms of Service, and Privacy Policy.
Expected results:
- Login page loads.
- All required UI elements are visible.

### TC-02: Redirect base URL to login page
Steps:
1. Navigate to the base URL.
Expected results:
- User is redirected to the login page.

### TC-03: Validate blank login submission
Steps:
1. Navigate to the login page.
2. Click Login without entering any data.
Expected results:
- Error messages appear for both email/mobile and password.
- User remains on the login page.

### TC-04: Validate missing email/mobile number
Steps:
1. Navigate to the login page.
2. Enter only a password.
3. Click Login.
Expected results:
- Error indicates the email/mobile field is required.
- Login is not submitted.

### TC-05: Validate missing password
Steps:
1. Navigate to the login page.
2. Enter only an email or mobile placeholder.
3. Click Login.
Expected results:
- Error indicates the password field is required.
- Login is not submitted.

### TC-06: Verify password masking and visibility toggle
Steps:
1. Enter a password.
2. Confirm the password is masked.
3. Use the visibility toggle.
4. Confirm the password becomes visible and then gets masked again.
Expected results:
- Password input toggles between masked and visible.

### TC-07: Verify navigation links on login page
Steps:
1. Click Forgot Password.
2. Verify password recovery flow opens.
3. Click Terms of Service.
4. Click Privacy Policy.
Expected results:
- Forgot Password, Terms of Service, and Privacy Policy navigate successfully.

### TC-08: Verify invalid credentials handling
Steps:
1. Enter invalid credentials.
2. Click Login.
Expected results:
- Login fails.
- User remains on login page.
- A generic error is displayed.

### TC-09: Verify dashboard redirect for unauthenticated access
Steps:
1. Navigate directly to the dashboard URL.
Expected results:
- User is redirected to the login page.

### TC-10: Conditional successful login using email
Steps:
1. Enter a valid email credential and password.
2. Click Login.
Expected results:
- User is redirected to the dashboard.
- Dashboard content loads.

### TC-11: Conditional successful login using mobile number
Steps:
1. Enter a valid mobile credential and password.
2. Click Login.
Expected results:
- User is redirected to the dashboard.
- Dashboard content loads.

### TC-12: Verify multiple login submissions are prevented
Steps:
1. Enter valid or invalid credentials.
2. Click Login rapidly multiple times.
Expected results:
- Only one authentication request is processed.
- The Login button disables while request is processing.

## Notes
- The plan is designed for Chromium, Firefox, and WebKit.
- Valid login verification is conditional due to missing credentials in the current workspace.
- Manual exploratory testing should capture screenshots and observed behavior.
