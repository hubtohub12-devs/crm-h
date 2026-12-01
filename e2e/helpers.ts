import { expect, type Page } from '@playwright/test';

/** Seeded mock users (mocks/db.ts). */
export const USERS = {
  owner: 'sarah@example.com', // Sarah Mitchell: owner of all four test workspaces
  agent: 'jake@example.com', // Jake Turner: agent at US Realty
  partner: 'omar@example.com', // Omar Haddad: partner admin of Skyline Partners
};

/** Demo mode accepts this password for every seeded user. */
export const PASSWORD = 'demo1234';

export async function login(page: Page, email: string, expectUrl: RegExp = /\/home/) {
  await page.goto('/login');
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.waitForURL(expectUrl, { timeout: 90_000 });
}

/** Creates a brand-new account (no workspace yet, so onboarding starts). */
export async function signUp(page: Page, name: string, email: string) {
  await page.goto('/signup');
  await page.getByLabel('Your name').fill(name);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill('demo-pass-123');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.waitForURL(/\/onboarding/, { timeout: 90_000 });
}

export function isMobile(page: Page) {
  return (page.viewportSize()?.width ?? 1200) < 1024;
}

export async function openQuickAdd(page: Page) {
  if (isMobile(page)) await page.getByRole('button', { name: 'Add lead' }).last().click();
  else await page.getByRole('banner').getByRole('button', { name: 'Add lead' }).click();
  await expect(page.getByRole('dialog', { name: 'Add lead' })).toBeVisible();
}
