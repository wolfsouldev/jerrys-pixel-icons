import { expect, test } from '@playwright/test';

test('the filename tester explains the rule and links unmatched names to the issue form', async ({ page }, testInfo) => {
    await page.goto('/#studio');
    const path = page.getByLabel('Nombre o ruta');
    const status = page.locator('#lookup-status');
    await expect(status).toContainText('Extensión: .tar.gz');
    await page.locator('#studio').screenshot({ path: testInfo.outputPath('studio.png') });
    await path.fill('PACKAGE.JSON');
    await expect(status).toContainText('Nombre exacto: package.json');
    await path.fill('/private/parent/missing.zzz');
    await expect(status).toContainText('Sin coincidencia específica');
    const link = page.locator('#lookup-request');
    const url = new URL(await link.getAttribute('href'));
    expect(url.searchParams.get('template')).toBe('icon-request.yml');
    expect(url.searchParams.get('title')).toBe('[Icono]: missing.zzz');
    await page.locator('#lookup-type').selectOption('folder');
    await path.fill('.devcontainer');
    await page.getByLabel('Mostrar carpeta abierta').check();
    await expect(page.locator('#lookup-image')).toHaveAttribute('src', 'icons/folders/devcontainer-open.svg');
    await page.getByRole('button', { name: 'Ver detalle' }).click();
    await expect(page.locator('#detail-id')).toHaveText('devcontainer_dir_open');
    await page.keyboard.press('Escape');
    await path.fill('');
    await expect(link).toBeHidden();
    await expect(status).toContainText('Introduce un nombre');
});

test('the sample explorer switches projects and updates closed and open folder art', async ({ page }) => {
    await page.goto('/#studio');
    await expect(page.locator('#sample-tree')).toContainText('App.tsx');
    await page.getByLabel('Proyecto', { exact: true }).selectOption('infra');
    const folder = page.locator('#sample-tree summary').filter({ hasText: '.devcontainer' });
    await expect(folder.locator('img')).toHaveAttribute('src', 'icons/folders/devcontainer-open.svg');
    await folder.focus();
    await page.keyboard.press('Enter');
    await expect(folder.locator('img')).toHaveAttribute('src', 'icons/folders/devcontainer.svg');
    await expect(page.locator('#sample-tree').getByText('devcontainer.json', { exact: true })).toBeHidden();
    await folder.click();
    await expect(page.locator('#sample-tree').getByText('devcontainer.json', { exact: true })).toBeVisible();
    await page.getByLabel('Proyecto', { exact: true }).selectOption('python');
    await expect(page.locator('#sample-tree').getByText('uv.lock')).toBeVisible();
});

test('news shows only the latest entry and keeps the rest in an expandable history', async ({ page }) => {
    await page.goto('/#news');
    const news = page.locator('#news-list');
    await expect(news.locator('.news-featured')).toContainText('Última novedad');
    await expect(news.locator('.news-featured')).toContainText('iconos nuevos');
    const history = news.locator('.news-history');
    await expect(history.locator('.news-group').first()).toBeHidden();
    await history.locator('summary').click();
    await expect(history.getByText('Nuevos iconos').first()).toBeVisible();
    await expect(history.getByText('Rediseñados en v0.4.0')).toBeVisible();
    await history.getByRole('link', { name: 'Biome' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('#detail-id')).toHaveText('biome');
    await expect(page).toHaveURL(/#icon-file%2Fbiome$/);
    await page.goBack();
    await expect(page.getByRole('dialog')).toBeHidden();
    await history.getByRole('link', { name: 'Biome' }).click();
    await page.reload();
    await expect(page.locator('#detail-id')).toHaveText('biome');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
});

test('NestJS is available in both selectors and Python remains available', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('jerry-gallery-theme', 'dark'));
    await page.goto('/#studio');
    const project = page.getByLabel('Proyecto', { exact: true });
    await project.selectOption('nestjs');
    const tree = page.locator('#sample-tree');
    for (const [name, asset] of [['app.module.ts', 'nest'], ['app.controller.ts', 'nest-controller'], ['app.service.ts', 'nest-service']]) {
        const row = tree.locator('.sample-row').filter({ hasText: name });
        await expect(row).toBeVisible();
        await expect(row.locator('img')).toHaveAttribute('src', `icons/files/${asset}.svg`);
    }
    await project.selectOption('python');
    await expect(tree.getByText('uv.lock', { exact: true })).toBeVisible();
    await expect(tree.getByText('main.py', { exact: true })).toBeVisible();

    await page.getByLabel('Paquete', { exact: true }).selectOption('nestjs');
    await expect(page.locator('.icon-card')).toHaveCount(16);
    await expect(page).toHaveURL(/pack=nestjs/);
    await page.reload();
    await expect(page.getByLabel('Paquete', { exact: true })).toHaveValue('nestjs');
    await page.getByRole('searchbox').fill('service.ts');
    await expect(page.locator('.icon-card')).toHaveCount(1);
    await expect(page.locator('.icon-card')).toHaveAttribute('data-key', 'file/nest-service');
    await page.getByRole('searchbox').fill('does-not-match');
    await page.getByRole('button', { name: 'Limpiar búsqueda y filtros' }).click();
    await expect(page.getByLabel('Paquete', { exact: true })).toHaveValue('all');
});

test('the new packs are filterable and listed in the history', async ({ page }) => {
    await page.goto('/#news');
    const history = page.locator('#news-list .news-history');
    await history.locator('summary').click();
    for (const title of ['Carpetas esenciales', 'Herramientas y CI', 'Lenguajes y medios', 'Listos para el tema claro']) {
        await expect(history.getByText(title, { exact: true })).toBeVisible();
    }
    await page.goto('/#studio');
    const project = page.getByLabel('Proyecto', { exact: true });
    await project.selectOption('tooling');
    await expect(page.locator('#sample-tree').getByText('jest.config.ts', { exact: true })).toBeVisible();
    await project.selectOption('media');
    await expect(page.locator('#sample-tree').getByText('schema.proto', { exact: true })).toBeVisible();
    await page.getByLabel('Paquete', { exact: true }).selectOption('tooling-ci');
    await expect(page).toHaveURL(/pack=tooling-ci/);
    expect(await page.locator('.icon-card').count()).toBeGreaterThan(20);
});

test('light mode swaps pale-outline icons for their light artwork and back', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('jerry-gallery-theme', 'light'));
    await page.goto('/#studio');
    await page.locator('#lookup-path').fill('config.yaml');
    await page.locator('#lookup').evaluate(form => form.requestSubmit());
    await expect(page.locator('#lookup-image')).toHaveAttribute('src', /icons\/files\/yaml-light\.svg$/);
    await expect(page.locator('#sample-tree img').first()).toBeVisible();
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('#lookup-image')).toHaveAttribute('src', /icons\/files\/yaml\.svg$/);
});
