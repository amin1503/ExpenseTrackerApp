const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');
 
const BASE_URL = 'http://localhost:5173';
 
function getDriver() {
  const options = new chrome.Options();
  const service = new chrome.ServiceBuilder(path.join(__dirname, 'chromedriver.exe'));
  return new Builder().forBrowser('chrome').setChromeOptions(options).setChromeService(service).build();
}
 
async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}
 
// ── TEST 1: Signup Page UI Elements ──────────────────────────────────
async function testSignupPageUI() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 1: Signup Page — UI elements visible');
    await driver.get(`${BASE_URL}/register`);
    await sleep(1000);
 
    const nameField = await driver.findElement(By.css('input[placeholder*="Amin"], input[name="name"], input[placeholder*="Full"]'));
    const emailField = await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]'));
    const passwordField = await driver.findElement(By.css('input[type="password"]'));
    const signupBtn = await driver.findElement(By.css('button'));
    const loginLink = await driver.findElement(By.linkText('Login'));
 
    if (nameField && emailField && passwordField && signupBtn && loginLink) {
      console.log('  ✅ PASS — All signup fields and links present');
    }
  } catch (e) {
    console.log('  ❌ FAIL — Missing element:', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 2: Valid Signup ──────────────────────────────────────────────
async function testValidSignup() {
  const driver = await getDriver();
  // Generate unique email each run to avoid duplicate user error
  const uniqueEmail = `testuser_${Date.now()}@gmail.com`;
  try {
    console.log('\n🔵 TEST 2: Valid Signup with new user');
    await driver.get(`${BASE_URL}/register`);
    await sleep(1000);
 
    await driver.findElement(By.css('input[placeholder*="Amin"], input[name="name"], input[placeholder*="Full"]')).sendKeys('Test User');
    await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]')).sendKeys(uniqueEmail);
    await driver.findElement(By.css('input[type="password"]')).sendKeys('Test@1234');
    await driver.findElement(By.css('button[type="submit"], button')).click();
 
    await sleep(2000);
    const url = await driver.getCurrentUrl();
    if (!url.includes('register')) {
      console.log('  ✅ PASS — Signup successful, redirected');
    } else {
      console.log('  ❌ FAIL — Still on signup page');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 3: Empty Fields ──────────────────────────────────────────────
async function testEmptySignup() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 3: Empty Fields — Block signup');
    await driver.get(`${BASE_URL}/register`);
    await sleep(1000);
 
    await driver.findElement(By.css('button[type="submit"], button')).click();
    await sleep(1000);
 
    const url = await driver.getCurrentUrl();
    if (url.includes('register')) {
      console.log('  ✅ PASS — Blocked empty signup');
    } else {
      console.log('  ❌ FAIL — Allowed signup with empty fields');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 4: Short Password Validation ────────────────────────────────
async function testShortPassword() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 4: Short Password (less than 8 chars)');
    await driver.get(`${BASE_URL}/register`);
    await sleep(1000);
 
    await driver.findElement(By.css('input[placeholder*="Amin"], input[name="name"], input[placeholder*="Full"]')).sendKeys('Test User');
    await driver.findElement(By.css('input[type="email"], input[placeholder*="john"]')).sendKeys('short@gmail.com');
    await driver.findElement(By.css('input[type="password"]')).sendKeys('123');
    await driver.findElement(By.css('button[type="submit"], button')).click();
 
    await sleep(1500);
    const url = await driver.getCurrentUrl();
    if (url.includes('register')) {
      console.log('  ✅ PASS — Blocked short password');
    } else {
      console.log('  ❌ FAIL — Allowed short password signup');
    }
  } catch (e) {
    console.log('  ❌ ERROR —', e.message);
  } finally {
    await driver.quit();
  }
}
 
// ── TEST 5: Navigate to Login from Signup ────────────────────────────
async function testNavigateToLogin() {
  const driver = await getDriver();
  try {
    console.log('\n🔵 TEST 5: Click "Login" link from Signup page');
    await driver.get(`${BASE_URL}/register`);
    await sleep(1000);
 
    await driver.findElement(By.linkText('Login')).click();
    await sleep(1500);
 
    const url = await driver.getCurrentUrl();
    if (url.includes('login')) {
      console.log('  ✅ PASS — Navigated to login page');
    } else {
      console.log('  ❌ FAIL — Did not navigate to login');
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
  console.log('  SIGNUP TESTS — Expense Tracker');
  console.log('=============================');
  await testSignupPageUI();
  await testEmptySignup();
  await testShortPassword();
  await testNavigateToLogin();
  await testValidSignup();
  console.log('\n✅ All signup tests completed.\n');
})();