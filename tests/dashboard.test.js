const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');
 
const BASE_URL = 'http://localhost:5173';
const TEST_EMAIL = 'austinmessi11@gmail.com';
const TEST_PASSWORD = '@rex1503';
 
function getDriver() {
  const options = new chrome.Options();
  const service = new chrome.ServiceBuilder(path.join(__dirname, 'chromedriver.exe'));
  return new Builder().forBrowser('chrome').setChromeOptions(options).setChromeService(service).build();
}
 
async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}
 
// Helper — Login first, then run test
async function loginFirst(driver) {
  await driver.get(`${BASE_URL}/login`);
  await sleep(1000);
  await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]')).sendKeys(TEST_EMAIL);
  await driver.findElement(By.css('input[type="password"]')).sendKeys(TEST_PASSWORD);
  await driver.findElement(By.css('button[type="submit"], button')).click();
  await sleep(2000);
}
 
// ── TEST 1: Dashboard Loads After Login ──────────────────────────────
async function testDashboardLoads() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 1: Dashboard loads after login');
    await loginFirst(driver);
 
    const url = await driver.getCurrentUrl();
    if (!url.includes('login')) {
      console.log('  ✅ PASS — Dashboard loaded successfully');
    } else {
      console.log('  ❌ FAIL — Still on login page');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 2: Dashboard Shows Charts ───────────────────────────────────
async function testChartsVisible() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 2: Dashboard — Charts visible');
    await loginFirst(driver);
    await sleep(1500);
 
    // Look for canvas (Chart.js renders into canvas)
    const canvases = await driver.findElements(By.css('canvas'));
    if (canvases.length > 0) {
      console.log(`  ✅ PASS — ${canvases.length} chart(s) rendered on dashboard`);
    } else {
      console.log('  ❌ FAIL — No charts found on dashboard');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 3: Add Income ────────────────────────────────────────────────
async function testAddIncome() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 3: Add Income entry');
    await loginFirst(driver);
    await sleep(1000);
 
    // Navigate to income section
    const incomeLinks = await driver.findElements(By.xpath("//*[contains(text(),'Income') or contains(text(),'income')]"));
    if (incomeLinks.length > 0) {
      await incomeLinks[0].click();
      await sleep(1000);
    }
 
    // Fill income form
    const inputs = await driver.findElements(By.css('input'));
    if (inputs.length >= 2) {
      await inputs[0].clear();
      await inputs[0].sendKeys('Freelance Work');  // title/description
      await inputs[1].clear();
      await inputs[1].sendKeys('5000');             // amount
      await sleep(500);
 
      const addBtn = await driver.findElement(By.xpath("//button[contains(text(),'Add') or contains(text(),'Save') or contains(text(),'Submit')]"));
      await addBtn.click();
      await sleep(1500);
      console.log('  ✅ PASS — Income entry submitted');
    } else {
      console.log('  ⚠️  SKIP — Could not locate income input fields (check your route)');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 4: Add Expense ───────────────────────────────────────────────
async function testAddExpense() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 4: Add Expense entry');
    await loginFirst(driver);
    await sleep(1000);
 
    const expenseLinks = await driver.findElements(By.xpath("//*[contains(text(),'Expense') or contains(text(),'expense')]"));
    if (expenseLinks.length > 0) {
      await expenseLinks[0].click();
      await sleep(1000);
    }
 
    const inputs = await driver.findElements(By.css('input'));
    if (inputs.length >= 2) {
      await inputs[0].clear();
      await inputs[0].sendKeys('Groceries');
      await inputs[1].clear();
      await inputs[1].sendKeys('1500');
      await sleep(500);
 
      const addBtn = await driver.findElement(By.xpath("//button[contains(text(),'Add') or contains(text(),'Save') or contains(text(),'Submit')]"));
      await addBtn.click();
      await sleep(1500);
      console.log('  ✅ PASS — Expense entry submitted');
    } else {
      console.log('  ⚠️  SKIP — Could not locate expense input fields (check your route)');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 5: Unauthenticated Access Redirect ───────────────────────────
async function testUnauthRedirect() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 5: Unauthenticated access redirects to login');
    await driver.get(`${BASE_URL}/dashboard`);
    await sleep(2000);
 
    const url = await driver.getCurrentUrl();
    if (url.includes('login') || url === `${BASE_URL}/`) {
      console.log('  ✅ PASS — Redirected to login when not authenticated');
    } else {
      console.log('  ❌ FAIL — Dashboard accessible without login');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── RUN ALL ──────────────────────────────────────────────────────────
(async () => {
  console.log('=============================');
  console.log('  DASHBOARD TESTS — Expense Tracker');
  console.log('=============================');
  await testDashboardLoads();
  await testChartsVisible();
  await testUnauthRedirect();
  await testAddIncome();
  await testAddExpense();
  console.log('\n✅ All dashboard tests completed.\n');
})();