const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');

const BASE_URL = 'http://localhost:5173';
const TEST_EMAIL = 'austinmessi11@gmail.com';
const TEST_PASSWORD = '@rex1503';

function getDriver() {
  const options = new chrome.Options();
  // options.addArguments('--headless'); // uncomment to run without opening browser
  const service = new chrome.ServiceBuilder(path.join(__dirname, 'chromedriver.exe'));
  return new Builder().forBrowser('chrome').setChromeOptions(options).setChromeService(service).build();
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ── TEST 1: Valid Login ──────────────────────────────────────────────
async function testValidLogin() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 1: Valid Login');
    await driver.get(`${BASE_URL}/login`);
    await sleep(1000);

    await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]')).sendKeys(TEST_EMAIL);
    await driver.findElement(By.css('input[type="password"]')).sendKeys(TEST_PASSWORD);
    await driver.findElement(By.css('button[type="submit"], button')).click();

    await sleep(2000);
    const url = await driver.getCurrentUrl();
    if (!url.includes('login')) {
      console.log('  ✅ PASS — Redirected to dashboard after login');
    } else {
      console.log('  ❌ FAIL — Still on login page (check credentials)');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}

// ── TEST 2: Invalid Login (wrong password) ───────────────────────────
async function testInvalidLogin() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 2: Invalid Login (wrong password)');
    await driver.get(`${BASE_URL}/login`);
    await sleep(1000);

    await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]')).sendKeys(TEST_EMAIL);
    await driver.findElement(By.css('input[type="password"]')).sendKeys('WrongPassword123');
    await driver.findElement(By.css('button[type="submit"], button')).click();

    await sleep(2000);
    const url = await driver.getCurrentUrl();
    if (url.includes('login')) {
      console.log('  ✅ PASS — Stayed on login page with wrong credentials');
    } else {
      console.log('  ❌ FAIL — Should not have logged in with wrong password');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}

// ── TEST 3: Empty Fields Validation ─────────────────────────────────
async function testEmptyLogin() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 3: Empty Fields — Login button without input');
    await driver.get(`${BASE_URL}/login`);
    await sleep(1000);

    await driver.findElement(By.css('button[type="submit"], button')).click();
    await sleep(1000);

    const url = await driver.getCurrentUrl();
    if (url.includes('login')) {
      console.log('  ✅ PASS — Blocked submission with empty fields');
    } else {
      console.log('  ❌ FAIL — Allowed login with empty fields');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}

// ── TEST 4: Login Page UI Elements Present ───────────────────────────
async function testLoginPageUI() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 4: Login Page — UI elements visible');
    await driver.get(`${BASE_URL}/login`);
    await sleep(1000);

    const emailField = await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]'));
    const passwordField = await driver.findElement(By.css('input[type="password"]'));
    const loginBtn = await driver.findElement(By.css('button'));
    const signupLink = await driver.findElement(By.linkText('Sign Up'));

    if (emailField && passwordField && loginBtn && signupLink) {
      console.log('  ✅ PASS — Email, Password, Login button, Sign Up link all present');
    }
  } catch (e) {
    console.log('  ❌ FAIL — Missing UI element:', e.message);
  } finally {
    await driver.quit();
  }
}

// ── RUN ALL ──────────────────────────────────────────────────────────
(async () => {
  console.log('=============================');
  console.log('  LOGIN TESTS — Expense Tracker');
  console.log('=============================');
  await testLoginPageUI();
  await testEmptyLogin();
  await testInvalidLogin();
  await testValidLogin();
  console.log('\n✅ All login tests completed.\n');
})();