import { expect, test } from '@playwright/test'

test('muestra el formulario para iniciar sesión con GitHub', async ({ page }) => {
  await page.goto('/login')

  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Continuar con GitHub' }),
  ).toBeVisible()
})

test('Auth.js ofrece GitHub como proveedor', async ({ request }) => {
  const response = await request.get('/api/auth/providers')

  expect(response.ok()).toBe(true)
  const providers = await response.json()
  expect(providers.github).toMatchObject({
    id: 'github',
    name: 'GitHub',
    type: 'oauth',
  })
})

test('carga la página de inicio', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('¡Hola, soy')
})

test('navega desde inicio hasta Acerca', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Acerca' }).click()

  await expect(page).toHaveURL(/\/acerca$/)
  await expect(page.getByRole('heading', { name: 'Sobre mí' })).toBeVisible()
})

test('el texto del blog es legible en modo oscuro', async ({ page }) => {
  await page.goto('/blog/hola-mundo')

  const contenido = page.getByRole('main')
  await expect(contenido.getByRole('heading', { name: 'Hola Mundo' })).toBeVisible()
  await expect(contenido).toContainText('Primer post')
  await expect(contenido).toHaveCSS('color', 'rgb(23, 23, 23)')
})

test('redirige al login cuando no hay sesión para el dashboard', async ({ page }) => {
  await page.goto('/dashboard')

  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()
})

test('redirige al login las páginas protegidas de perfil y configuración', async ({
  page,
}) => {
  for (const route of ['/perfil', '/configuracion']) {
    await page.goto(route)

    await expect(page).toHaveURL(/\/login$/)
    await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()
  }
})
