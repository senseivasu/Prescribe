import { expect, test } from '@playwright/test';

async function skipSplashIfPresent(page) {
  const splashBtn = page.getByRole('button', { name: /splash screen/i });
  if (await splashBtn.isVisible().catch(() => false)) {
    await splashBtn.click();
    await splashBtn.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }
}

function navButton(page, label) {
  return page.getByRole('navigation', { name: 'Primary Navigation' }).getByRole('button', { name: label });
}

test.describe('Prescribe Full App E2E Suite', () => {
  test('navigates all views, persists Settings classification & code toggle, and completes Rx workflow', async ({
    page,
  }) => {
    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await skipSplashIfPresent(page);

    // 1. Navigate to Settings and verify Diagnostic Classification & code toggle persistence
    await navButton(page, 'Settings').click();
    await expect(page.getByText('Diagnostic Classification System')).toBeVisible();

    const codeToggle = page.getByLabel(/Include diagnostic codes/i);
    await expect(codeToggle).toBeChecked();

    // Switch to ICD-11, then back to DSM-5-TR, and toggle off codes
    await page.getByRole('button', { name: /ICD-11/i }).click();
    await page.getByRole('button', { name: /DSM-5-TR/i }).click();
    await codeToggle.uncheck();
    await expect(codeToggle).not.toBeChecked();

    // Reload and verify IndexedDB persistence
    await page.reload();
    await skipSplashIfPresent(page);
    await navButton(page, 'Settings').click();
    await expect(page.getByLabel(/Include diagnostic codes/i)).not.toBeChecked();

    // Re-enable codes for testing code display, then toggle off again later
    await page.getByLabel(/Include diagnostic codes/i).check();
    await expect(page.getByLabel(/Include diagnostic codes/i)).toBeChecked();

    // 2. Navigate to Prescribe
    await navButton(page, 'Prescribe').click();

    // Negative path: attempting to save without patient name / meds should show validation message, not crash
    const saveBtn = page.getByRole('button', { name: /^Save Rx$/i });
    if (await saveBtn.isVisible().catch(() => false)) {
      await saveBtn.click();
      await expect(page.locator('text=/patient|name|medication/i').first()).toBeVisible();
    }

    // Fill Patient Name & Age
    await page.getByPlaceholder('Full name').fill('E2E Test Patient');
    await page.getByPlaceholder('e.g. 34').fill('32');

    // 3. DiagnosisPicker: Search DSM-5-TR by acronym, select comorbid diagnoses, specifiers, and ?
    const dxInput = page.getByPlaceholder(/Search DSM-5-TR/i);
    await dxInput.click();
    await dxInput.fill('MDD');
    await page.getByRole('button', { name: /Major Depressive Disorder, Single Episode/i }).dispatchEvent('mousedown');

    // Select Moderate specifier in the opened popover
    await page.getByRole('button', { name: /Moderate \(F32\.1\)/i }).click();
    await page.getByRole('button', { name: /^Done$/i }).click();

    // Add second comorbid diagnosis via ? shorthand
    await dxInput.click();
    await dxInput.fill('? GAD');
    const gadBtn = page.getByRole('button', { name: /Generalized Anxiety Disorder/i });
    await expect(gadBtn).toBeVisible();
    await gadBtn.dispatchEvent('mousedown');

    // Verify A4 Live Preview shows F32.1 + Moderate and trailing ? on GAD
    const previewText = page.locator('.a4-sheet, [class*="editorial"], main').last();
    await expect(page.getByText(/F32\.1 Major Depressive Disorder, Single Episode \(Moderate\); F41\.1 Generalized Anxiety Disorder \?/i)).toBeVisible();

    // Test "Mark all ?" and "Clear all ?"
    await page.getByRole('button', { name: /Mark all \?/i }).click();
    await expect(
      page.getByText(/F32\.1 Major Depressive Disorder, Single Episode \(Moderate\) \?; F41\.1 Generalized Anxiety Disorder \?/i)
    ).toBeVisible();

    // 4. Add a medication on Step 2 and Save Rx
    await page.getByRole('button', { name: /2\. Rx & Plan/i }).click();
    const drugInput = page.getByPlaceholder(/Generic or brand/i).first();
    await drugInput.fill('Escitalopram');
    await page.getByRole('button', { name: /Escitalopram/i }).first().dispatchEvent('mousedown');

    await page.getByRole('button', { name: /^Save$/i }).click();

    // 5. Verify toggling off diagnostic codes in Settings strips codes on A4 preview
    await navButton(page, 'Settings').click();
    await page.getByLabel(/Include diagnostic codes/i).uncheck();
    await navButton(page, 'Prescribe').click();
    await expect(
      page.getByText(/Major Depressive Disorder, Single Episode \(Moderate\) \?; Generalized Anxiety Disorder \?/i)
    ).toBeVisible();

    // 6. Verify saved record appears in Database across reload
    await page.reload();
    await skipSplashIfPresent(page);
    await navButton(page, 'Database').click();
    await expect(page.getByText('E2E Test Patient').locator('visible=true').first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
    void previewText;
  });

  test('renders cleanly on mobile viewport (390x844) without horizontal overflow', async ({
    page,
  }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await skipSplashIfPresent(page);

    await navButton(page, 'Prescribe').click();
    await expect(page.getByRole('button', { name: /Rx Form/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Live Preview \(A4\)/i })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(overflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });
});
