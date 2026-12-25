import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const modulePath = process.env.PALASH_PLAYWRIGHT_MODULE;
const { chromium } = await import(modulePath ? pathToFileURL(modulePath) : 'playwright');
const browser = await chromium.launch({
  executablePath: process.env.PALASH_BROWSER_EXECUTABLE,
  timeout: 15_000,
});

function button(page, name) {
  return page.getByRole('button', { name, exact: true });
}

async function generate(page, url) {
  await page.goto(url + '/lessons/create');
  assert.equal(await button(page, 'Generate AI Lesson').isDisabled(), true);
  assert.equal(await button(page, 'Literacy').isDisabled(), true);
  await button(page, 'Grade 1').click();
  await button(page, 'Literacy').click();
  await page.getByRole('button', { name: /Letter Recognition/ }).click();
  await button(page, 'Generate AI Lesson').click();
  await button(page, 'Preview Lesson').click();
  await page.waitForURL(/\/lessons\/[^/]+$/);
}

async function withApp(api, test) {
  const server = await createServer({
    envDir: false,
    define: { 'import.meta.env.VITE_API_BASE_URL': api ? '"/"' : '""' },
    server: { host: '127.0.0.1', port: 0 },
  });
  const context = await browser.newContext();
  try {
    await server.listen();
    const address = server.httpServer.address();
    const page = await context.newPage();
    page.setDefaultTimeout(12_000);
    await page.route('https://**/*', route => route.abort());
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await test(page, 'http://127.0.0.1:' + address.port, context);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await server.close();
  }
}

function fakeWav() {
  const wav = Buffer.alloc(44 + 48000);
  for (const [offset, text] of [[0, 'RIFF'], [8, 'WAVE'], [12, 'fmt '], [36, 'data']]) wav.write(text, offset);
  for (const [offset, value] of [[4, 48036], [16, 16], [24, 24000], [28, 48000], [40, 48000]]) wav.writeUInt32LE(value, offset);
  for (const [offset, value] of [[20, 1], [22, 1], [32, 2], [34, 16]]) wav.writeUInt16LE(value, offset);
  return wav;
}

try {
  await withApp(false, async (page, url) => {
    await page.goto(url);
    await page.locator('main').waitFor();
    await page.goto(url + '/dashboard');
    await page.waitForURL('**/login');
    await button(page, 'Use Demo Credentials').click();
    await page.getByLabel('Password', { exact: true }).fill('incorrect');
    await button(page, 'Sign in').click();
    await page.getByRole('alert').filter({ hasText: 'Invalid email or password' }).waitFor();
    assert.equal(new URL(page.url()).pathname, '/login');
    await button(page, 'Use Demo Credentials').click();
    await button(page, 'Sign in').click();
    await page.waitForURL('**/dashboard');
    await generate(page, url);
    await page.getByText('Demo lesson.', { exact: false }).waitFor();
    await page.reload();
    await page.getByRole('heading', { name: /demo draft/i }).waitFor();
    await button(page, 'Save lesson text offline').click();
    await button(page, 'Saved to this device').waitFor();
    await page.getByRole('link', { name: 'Offline Library', exact: true }).click();
    await page.getByRole('link', { name: 'Open saved lesson' }).click();
    await page.getByRole('link', { name: 'Back to offline library' }).click();
    await button(page, 'Remove download').click();
    await page.getByText('Save a lesson to this device from').waitFor();
    await page.getByRole('link', { name: 'Students', exact: true }).click();
    await page.getByLabel('Search students by name').fill('zzzz');
    await page.getByText('No students found').waitFor();
    await page.getByLabel('Search students by name').clear();
    await page.getByRole('combobox', { name: 'Grade' }).selectOption({ label: 'Grade 1' });
    await page.getByText('View profile', { exact: true }).last().click();
    await page.locator('details[open]').getByText('Learning language: Santali').waitFor();
    await page.getByRole('link', { name: 'Progress', exact: true }).click();
    await page.getByRole('heading', { name: 'Progress & Reports' }).waitFor();
    await page.getByRole('link', { name: 'Settings', exact: true }).click();
    await page.getByRole('heading', { name: 'Account settings' }).waitFor();
    await page.getByTitle('Logout', { exact: true }).click();
    await page.waitForURL('**/login');
    await page.goto(url + '/page-that-does-not-exist');
    await page.getByRole('heading', { name: '404' }).waitFor();
    console.log('PASS: landing, protected login, demo lesson generation and refresh, downloads, roster, reports, settings and logout');
  });

  await withApp(true, async (page, url, context) => {
    let signedIn = false;
    let lesson;
    let audioRequests = 0;
    const time = '2026-01-01T00:00:00Z';
    const teacher = { id: 'qa-teacher', name: 'Test Teacher', email: 'qa@example.test', role: 'teacher', preferredLanguage: 'sat', createdAt: time };
    const content = { title: 'Santali QA fixture', objectives: ['Sample objective'], steps: ['Sample step'],
      activities: ['Sample activity'], quiz: [{ question: 'Sample question', answer: 'Sample answer' }] };
    const id = '422b4436-f2ea-47ca-a26e-71c879ab42f7';
    await page.route('**/api/**', async route => {
      const path = new URL(route.request().url()).pathname;
      const method = route.request().method();
      if (path === '/api/auth/login') {
        signedIn = true;
        return route.fulfill({ json: teacher });
      }
      if (!signedIn) return route.fulfill({ status: 401, json: { detail: 'Sign in to continue.' } });
      if (path === '/api/auth/me') return route.fulfill({ json: teacher });
      if (path === '/api/auth/logout') {
        signedIn = false;
        return route.fulfill({ status: 204 });
      }
      if (path === '/api/lessons/generate') {
        const input = route.request().postDataJSON();
        assert.equal(input.language, 'sat');
        lesson = { id, content, status: 'draft', authorId: teacher.id, grade: input.grade, domain: input.domain,
          learningOutcomeId: input.outcome_id, languageId: 'sat', revision: 1, createdAt: time, updatedAt: time };
        return route.fulfill({ status: 201, json: lesson });
      }
      if (path === '/api/lessons') return route.fulfill({ json: lesson ? [lesson] : [] });
      if (path.endsWith('/approve')) {
        lesson = { ...lesson, status: 'approved' };
        return route.fulfill({ json: lesson });
      }
      if (path.endsWith('/audio')) {
        audioRequests++;
        if (audioRequests === 1) {
          return route.fulfill({ status: 429, json: { detail: 'Narration quota exceeded. Try again later.' } });
        }
        return route.fulfill({ status: 200, contentType: 'audio/wav', body: fakeWav() });
      }
      if (path === '/api/lessons/' + id && method === 'PATCH') {
        lesson = { ...lesson, status: 'draft', revision: lesson.revision + 1, content: route.request().postDataJSON().content };
      }
      if (path === '/api/lessons/' + id) return route.fulfill({ json: lesson });
      return route.fulfill({ status: 404, json: { detail: 'Unexpected test API route.' } });
    });
    await page.goto(url + '/login');
    await page.getByLabel('Email address').fill(teacher.email);
    await page.getByLabel('Password', { exact: true }).fill('synthetic-qa-password');
    await button(page, 'Sign in').click();
    await page.waitForURL('**/dashboard');
    await generate(page, url);
    assert.equal(await button(page, 'Generate audio and save offline').count(), 0);
    await button(page, 'Approve revision').click();
    await button(page, 'Generate audio and save offline').click();
    await page.getByRole('alert').filter({ hasText: 'Narration quota exceeded' }).waitFor();
    assert.equal(await page.locator('audio').count(), 0);
    await button(page, 'Generate audio and save offline').click();
    const audio = page.locator('audio');
    await audio.waitFor();
    assert.equal(await audio.evaluate(element => element.src.startsWith('blob:')), true);
    await page.getByText('Show answer to question 1').click();
    await page.getByText('Sample answer', { exact: true }).waitFor();
    await page.reload();
    await button(page, 'Narration saved').waitFor();
    assert.equal(audioRequests, 2);
    await context.setOffline(true);
    await page.getByRole('link', { name: 'Offline Library', exact: true }).click();
    await page.getByRole('link', { name: 'Open saved lesson' }).click();
    await audio.waitFor();
    await audio.evaluate(async element => {
      element.muted = true;
      await element.play();
      if (element.paused || !Number.isFinite(element.duration)) throw new Error('Saved narration did not play.');
    });
    await context.setOffline(false);
    assert.equal(audioRequests, 2);
    await page.getByRole('link', { name: 'My Lessons', exact: true }).click();
    const search = page.getByPlaceholder('Search lessons...');
    await search.fill('unmatched lesson');
    await page.getByText('No matching lessons.').waitFor();
    await search.clear();
    await button(page, 'All statuses').click();
    await button(page, 'Approved only').waitFor();
    await button(page, 'Open lesson').click();
    await button(page, 'Edit lesson').click();
    await page.getByLabel('Title', { exact: true }).fill('Revised QA fixture');
    await button(page, 'Save new revision').click();
    await button(page, 'Approve revision').waitFor();
    await page.getByRole('heading', { name: 'Revised QA fixture' }).waitFor();
    assert.equal(await audio.count(), 0);
    await page.setViewportSize({ width: 390, height: 844 });
    await button(page, 'Open sidebar').click();
    await page.keyboard.press('Escape');
    assert.equal(await button(page, 'Open sidebar').getAttribute('aria-expanded'), 'false');
    await button(page, 'Open sidebar').click();
    await page.getByRole('link', { name: 'Offline Library', exact: true }).click();
    await page.getByText('Save a lesson to this device from').waitFor();
    await button(page, 'Open sidebar').click();
    await page.getByTitle('Logout', { exact: true }).click();
    await page.waitForURL('**/login');
    console.log('PASS: teacher frontend with mocked API, revision approval/edit, quiz, WAV playback while offline and mobile navigation');
  });
} finally {
  await browser.close();
}
