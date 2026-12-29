
import { test, expect } from '@playwright/test';

// TEST 1: Application should open successfully
test('Todo application should open successfully', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Login to Todo App' })
  ).toBeVisible();
});

// TEST 2: Login page should display email and password fields
test('Login page should display email and password fields', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByPlaceholder('Email')).toBeVisible();

  await expect(
    page.getByPlaceholder('Password (minimum 8 characters)')
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Login' })
  ).toBeVisible();
});

// TEST 3: User should be able to open registration form
test('User should be able to open registration form', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Register' }).click();

  await expect(
    page.getByRole('heading', { name: 'Create Account' })
  ).toBeVisible();

  await expect(page.getByPlaceholder('Full Name')).toBeVisible();
});

// TEST 4: User should login and create a Todo
test('User should login and create a Todo', async ({ page }) => {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;

  if (!email || !password) {
    throw new Error('Set E2E_EMAIL and E2E_PASSWORD first');
  }

  await page.goto('/');

  // Login
  await page.getByPlaceholder('Email').fill(email);

  await page
    .getByPlaceholder('Password (minimum 8 characters)')
    .fill(password);

  await page.getByRole('button', { name: 'Login', exact: true }).click();

  // Verify dashboard
  await expect(
    page.getByPlaceholder('Enter your task')
  ).toBeVisible({ timeout: 15000 });

  // Create Todo
  const todoTitle = `Playwright Task ${Date.now()}`;

  await page.getByPlaceholder('Enter your task').fill(todoTitle);

  await page.getByRole('button', { name: 'Add Todo' }).click();

  // Verify Todo appears
  await expect(page.getByText(todoTitle)).toBeVisible({
    timeout: 15000,
  });
});

// TEST 5: User should mark a Todo as completed
test('User should mark a Todo as completed', async ({ page }) => {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;

  if (!email || !password) {
    throw new Error('Set E2E_EMAIL and E2E_PASSWORD first');
  }

  await page.goto('/');

  // Login
  await page.getByPlaceholder('Email').fill(email);

  await page
    .getByPlaceholder('Password (minimum 8 characters)')
    .fill(password);

  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(
    page.getByPlaceholder('Enter your task')
  ).toBeVisible({ timeout: 15000 });

  // Create a new Todo
  const todoTitle = `Complete Task ${Date.now()}`;

  await page.getByPlaceholder('Enter your task').fill(todoTitle);
  await page.getByRole('button', { name: 'Add Todo' }).click();

  const todo = page.locator('.todo-item').filter({ hasText: todoTitle });
  const checkbox = todo.getByRole('checkbox');

  await expect(todo).toBeVisible({ timeout: 15000 });

  // Mark Todo as completed
  await checkbox.click();

  // Verify successful update
  await expect(
    page.getByText('Todo marked as completed!')
  ).toBeVisible({ timeout: 15000 });

  // Verify checkbox is checked
  await expect(checkbox).toBeChecked();
});

// TEST 6: User should delete a Todo
test('User should delete a Todo', async ({ page }) => {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;

  if (!email || !password) {
    throw new Error('Set E2E_EMAIL and E2E_PASSWORD first');
  }

  await page.goto('/');

  // Login
  await page.getByPlaceholder('Email').fill(email);

  await page
    .getByPlaceholder('Password (minimum 8 characters)')
    .fill(password);

  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(
    page.getByPlaceholder('Enter your task')
  ).toBeVisible({ timeout: 15000 });

  // Create a Todo
  const todoTitle = `Delete Task ${Date.now()}`;

  await page.getByPlaceholder('Enter your task').fill(todoTitle);
  await page.getByRole('button', { name: 'Add Todo' }).click();

  const todo = page.locator('.todo-item').filter({ hasText: todoTitle });

  await expect(todo).toBeVisible({ timeout: 15000 });

  // Delete Todo
  await todo.getByRole('button', { name: 'Delete' }).click();

  // Verify Todo is deleted
  await expect(todo).toHaveCount(0);
});
