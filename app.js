import puppeteer from "puppeteer";
import fs from "fs";

console.clear();

const main = async () => {
  // Launch the browser and open a new blank page
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Navigate the page to a URL.
  await page.goto("https://webscraper.io/test-sites/tables");

  // Set screen size.
  await page.setViewport({ width: 1080, height: 1024 });

  if (!fs.existsSync("./screenshots")) {
    fs.mkdirSync("./screenshots");
  }

  setTimeout(async () => {
    await page.screenshot({
      path: "./screenshots/page.webp",
      type: "webp",
    });

    await browser.close();
  }, 5000);
};

main();
