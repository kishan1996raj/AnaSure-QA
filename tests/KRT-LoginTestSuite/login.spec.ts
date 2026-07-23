import { test, expect } from '@playwright/test';

const loginUrl = 'https://krtapp.knowledgerealtytrust.com/auth/login';
const baseUrl = 'https://krtapp.knowledgerealtytrust.com/';
const dashboardUrl = 'https://krtapp.knowledgerealtytrust.com/main/dashboard/';
const forgotPasswordUrl = 'https://krtapp.knowledgerealtytrust.com/auth/forgot_password';
const termsUrl = 'https://krtapp.knowledgerealtytrust.com/terms-of-service';
const privacyUrl = 'https://krtapp.knowledgerealtytrust.com/privacy-policy';

const credentials = {
  email: process.env.KRT_LOGIN_EMAIL || '',
  mobile: process.env.KRT_LOGIN_MOBILE || '',
  password: process.env.KRT_LOGIN_PASSWORD || '',
};

const invalidEmail = 'invalid@example.com';
const invalidPassword = 'BadPassword123';

const emailField = 'input[name="email"]';
const passwordField = 'input[name="password"]';
const loginButton = 'button:has-text("Login")';

test.describe('KRT Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
  });

  test('TC-01: Verify login page elements', async ({ page }) => {
    await expect(page).toHaveURL(loginUrl);
    await expect(page).toHaveTitle(/KRT - Login/);
    await expect(page.locator('text=Welcome to KRT')).toBeVisible();
    await expect(page.locator(emailField)).toBeVisible();
    await expect(page.locator(passwordField)).toBeVisible();
    await expect(page.locator(loginButton)).toBeVisible();
    await expect(page.locator('text=Forgot password?')).toBeVisible();
    await expect(page.locator('text=Terms of Service')).toBeVisible();
    await expect(page.locator('text=Privacy Policy')).toBeVisible();
  });

  test('TC-02: Redirect base URL to login page', async ({ page }) => {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-03: Validate blank login submission', async ({ page }) => {
    await page.click(loginButton);
    await expect(page.locator('.errorMessage')).toContainText('The Email/Username field is required');
    await expect(page.locator('.errorMessage')).toContainText('The Password field is required');
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-04: Validate missing email/mobile number', async ({ page }) => {
    await page.fill(passwordField, 'SomePassword123!');
    await page.click(loginButton);
    await expect(page.locator('.errorMessage')).toContainText('The Email/Username field is required');
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-05: Validate missing password', async ({ page }) => {
    await page.fill(emailField, 'user@example.com');
    await Promise.all([
      page.waitForResponse(response => response.url().includes('/auth/login') && response.status() === 403).catch(() => null),
      page.click(loginButton),
    ]);
    await expect(page.locator('text=403 Forbidden')).toBeVisible({ timeout: 5000 }).catch(async () => {
      await expect(page.locator('.errorMessage')).toContainText('The Password field is required');
    });
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-06: Verify password masking and visibility toggle', async ({ page }) => {
    const passwordInput = page.locator(passwordField);
    await passwordInput.fill('Password123');
    await expect(passwordInput).toHaveAttribute('type', 'password');

    const toggle = page.locator('.password-toggle-icon');
    if (await toggle.count() > 0) {
      await toggle.click();
      await expect(passwordInput).toHaveAttribute('type', 'text');
      await toggle.click();
      await expect(passwordInput).toHaveAttribute('type', 'password');
    } else {
      test.skip(true, 'Password visibility toggle not present');
    }
  });

  test('TC-07: Verify navigation links on login page', async ({ page }) => {
    await page.locator('a:has-text("Forgot password?")').click();
    await expect(page).toHaveURL(forgotPasswordUrl);

    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('a:has-text("Terms of Service")').click();
    await expect(page).toHaveURL(termsUrl);

    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await page.locator('a:has-text("Privacy Policy")').click();
    await expect(page).toHaveURL(privacyUrl);
  });

  test('TC-08: Verify invalid credentials handling', async ({ page }) => {
    await page.fill(emailField, invalidEmail);
    await page.fill(passwordField, invalidPassword);
    await page.click(loginButton);
    await expect(page.locator('text=You don\'t have an account linked with KRT')).toBeVisible();
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-09: Verify dashboard redirect for unauthenticated access', async ({ page }) => {
    await page.goto(dashboardUrl, { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(loginUrl);
  });

  test('TC-10: Conditional successful login using email', async ({ page }) => {
    test.skip(!credentials.email || !credentials.password, 'No valid email/password credentials provided');
    await page.fill(emailField, credentials.email);
    await page.fill(passwordField, credentials.password);
    await Promise.all([
      page.waitForURL(dashboardUrl, { timeout: 15000 }),
      page.click(loginButton),
    ]);
    await expect(page).toHaveURL(dashboardUrl);
  });

  test('TC-11: Conditional successful login using mobile number', async ({ page }) => {
    test.skip(!credentials.mobile || !credentials.password, 'No valid mobile/password credentials provided');
    await page.fill(emailField, credentials.mobile);
    await page.fill(passwordField, credentials.password);
    await Promise.all([
      page.waitForURL(dashboardUrl, { timeout: 15000 }),
      page.click(loginButton),
    ]);
    await expect(page).toHaveURL(dashboardUrl);
  });

  test('TC-12: Verify multiple login submissions are prevented', async ({ page }) => {
    let postCount = 0;
    page.on('request', (request) => {
      if (request.url().includes('/auth/login') && request.method() === 'POST') {
        postCount += 1;
      }
    });

    await page.fill(emailField, invalidEmail);
    await page.fill(passwordField, invalidPassword);
    await Promise.all([
      page.waitForResponse(response => response.url().includes('/auth/login') && response.status() !== 0),
      page.click(loginButton),
      page.click(loginButton),
    ]);

    expect(postCount).toBeLessThanOrEqual(1);
  });
});
