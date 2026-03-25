import { chromium } from 'playwright';

const baseUrl = 'http://127.0.0.1:3000';

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function textExists(page, text) {
  const locator = page.getByText(text, { exact: false });
  return (await locator.count()) > 0;
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  const results = [];

  const record = (name, ok, detail = '') => {
    results.push({ name, ok, detail });
  };

  const runStep = async (name, fn) => {
    try {
      const detail = await fn();
      record(name, true, detail || 'ok');
    } catch (error) {
      record(name, false, error instanceof Error ? error.message : String(error));
    }
  };

  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.evaluate(() => localStorage.clear());
    await runStep('home-render', async () => {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      assert(await textExists(page, 'VibeCoder'), 'Home hero title missing');
      return 'Home hero rendered';
    });

    await runStep('hackathons-render', async () => {
      await page.goto(`${baseUrl}/hackathons`, { waitUntil: 'networkidle' });
      assert(await textExists(page, '해커톤 탐색'), 'Hackathons page title missing');
      return 'Hackathons page rendered';
    });

    await runStep('hackathons-filter-buttons', async () => {
      for (const filter of ['예정', '진행중', '종료됨', '모두']) {
        await page.getByRole('button', { name: filter }).click();
        await page.waitForTimeout(120);
      }
      return 'All status filters clickable';
    });

    await runStep('detail-8-sections', async () => {
      await page.goto(`${baseUrl}/hackathons/daker-handover-2026-03`, { waitUntil: 'networkidle' });
      assert(await textExists(page, '리더보드'), 'Detail page did not render required sections');

      const sectionHeadings = ['개요', '팀', '평가 기준', '상금', '안내', '일정', '제출', '리더보드'];
      for (const heading of sectionHeadings) {
        const found = await textExists(page, heading);
        assert(found, `Missing section heading: ${heading}`);
      }
      return 'All required detail sections found';
    });

    await runStep('submit-success-feedback', async () => {
      await page.getByRole('button', { name: '제출' }).first().click();
      await page.getByLabel('팀 이름 *').fill('E2E-Team-A');
      await page.getByLabel('웹사이트 URL').fill('https://example.com/e2e-team-a');
      await page.getByRole('button', { name: '제출하기' }).click();
      await page.waitForTimeout(700);
      assert(await textExists(page, '제출되었습니다'), 'Submit success feedback missing');
      return 'Submission success UI shown';
    });

    await runStep('submit-to-leaderboard', async () => {
      await page.getByRole('button', { name: '리더보드' }).first().click();
      await page.waitForTimeout(300);
      assert(await textExists(page, 'E2E-Team-A'), 'Submitted team not found on leaderboard');
      return 'Submitted team appears on leaderboard';
    });

    await runStep('leaderboard-persistence', async () => {
      await page.reload({ waitUntil: 'networkidle' });
      assert(await textExists(page, 'E2E-Team-A'), 'Leaderboard entry did not persist after reload');
      return 'Leaderboard persisted after reload';
    });

    await runStep('rankings-reflect-submission', async () => {
      await page.goto(`${baseUrl}/rankings`, { waitUntil: 'networkidle' });
      assert(await textExists(page, '글로벌 랭킹'), 'Rankings page title missing');

      let foundTeam = await textExists(page, 'E2E-Team-A');
      if (!foundTeam) {
        const tabButtons = page.locator('button');
        const count = await tabButtons.count();
        for (let i = 0; i < count; i += 1) {
          const btn = tabButtons.nth(i);
          const text = (await btn.innerText()).trim();
          if (!text || text === '순위' || text === '팀') {
            continue;
          }
          await btn.click().catch(() => {});
          await page.waitForTimeout(200);
          foundTeam = await textExists(page, 'E2E-Team-A');
          if (foundTeam) {
            return `Found team after switching rankings tab: ${text}`;
          }
        }
      }

      assert(foundTeam, 'Submitted team missing on rankings page across tabs');
      return 'Rankings page reflects submitted team';
    });

    await runStep('camp-route-render', async () => {
      await page.goto(`${baseUrl}/camp`, { waitUntil: 'networkidle' });
      const campVisible = await page.locator('main, body').first().isVisible();
      assert(campVisible, 'Camp page did not render');
      return 'Camp route rendered';
    });

    await runStep('invalid-slug-error-state', async () => {
      await page.goto(`${baseUrl}/hackathons/not-a-real-slug`, { waitUntil: 'networkidle' });
      assert(await textExists(page, '해커톤을 찾을 수 없습니다'), 'Invalid slug error state missing');
      return 'Invalid slug shows error state';
    });
  } catch (error) {
    record('fatal', false, error instanceof Error ? error.message : String(error));
  } finally {
    await browser.close();
  }

  const ok = results.every((r) => r.ok);
  console.log(JSON.stringify({ ok, results }, null, 2));
  process.exit(ok ? 0 : 1);
}

run();
