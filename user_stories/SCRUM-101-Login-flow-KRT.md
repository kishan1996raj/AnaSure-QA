# SCRUM-101: KRT Login and Dashboard Navigation

Product: KRT – Knowledge Realty Trust

Primary URL: http://krtapp.knowledgerealtytrust.com/
Login URL: http://krtapp.knowledgerealtytrust.com/auth/login
Dashboard URL: http://krtapp.knowledgerealtytrust.com/main/dashboard/

## User Story
As a registered KRT user,
I want to access the KRT login page, enter my registered email address or mobile number and password,
so that I can securely log in and access the KRT dashboard and its available services.

## Business Value
This functionality provides registered KRT users with a secure entry point to the application and ensures that only authenticated users can access the dashboard, resident services, announcements, bookings, documents, contacts, polls, and other authorised modules.

## Preconditions
- The user must be registered in the KRT application.
- The user account must be active.
- The user must have valid login credentials.
- The KRT application and authentication services must be available.

## User Flow
1. The user opens http://krtapp.knowledgerealtytrust.com/
2. The application redirects unauthenticated users to http://krtapp.knowledgerealtytrust.com/auth/login
3. The login page displays:
   - Knowledge Realty Trust logo
   - "Welcome to KRT" heading
   - Email/Mobile Number field
   - Password field
   - Show/Hide Password icon
   - Forgot Password link
   - Login button
   - Terms of Service link
   - Privacy Policy link
4. The user enters a valid registered email address or mobile number.
5. The user enters the correct password.
6. The user clicks Login.
7. The system validates the credentials.
8. After successful authentication, the user is redirected to the dashboard.
9. The dashboard displays modules and information based on the user’s assigned role and permissions.

## Acceptance Criteria
- AC-01: Redirect unauthenticated traffic from the base URL to the login page.
- AC-02: Login page displays KRT branding, email/mobile field, password input, visibility icon, forgot password, login button, Terms of Service, and Privacy Policy.
- AC-03: Missing Email/Mobile Number must show a validation message and prevent submission.
- AC-04: Missing Password must show a validation message and prevent submission.
- AC-05: Blank form submission must show both mandatory field errors and keep the user on the login page.
- AC-06: Password input must be masked by default.
- AC-07: Password visibility toggle must show and hide the password.
- AC-08: Valid email-based login must redirect to the dashboard.
- AC-09: Valid mobile-number-based login must redirect to the dashboard.
- AC-10: Invalid credentials must be rejected with a generic error message.
- AC-11: Inactive/blocked accounts must not be allowed to log in.
- AC-12: Multiple login button clicks must not trigger duplicate authentication requests.
- AC-13: Server/network failures must show a retryable error.
- AC-14: Unauthenticated access to the dashboard must redirect to login.
- AC-15: Dashboard must display the user’s profile and authorized modules after login.
- AC-16: Forgot Password must redirect to the password-recovery flow.
- AC-17: Terms and Privacy links must open successfully without authentication.
- AC-18: Authenticated users accessing login URL must be redirected to the dashboard.

## Notes
- No valid credentials are available in the current workspace.
- This story is evaluated against the live KRT login page.
