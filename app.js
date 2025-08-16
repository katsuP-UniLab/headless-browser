import puppeteer from "puppeteer";
import fs from "fs";

console.clear();

(async () => {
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
    let baseData = await page.evaluate(() => {
      const trs = Array.from(document.querySelectorAll("table tr"));
      return trs.map((td) => td.innerText);
    });

    let analyzed = () => {
      const newArrayData = [];

      const headArray = [];

      for (let i = 0; i < baseData.length; i++) {
        let head = baseData[i].split("\t");
        if (i == 0) {
          for (let j = 0; j < head.length; j++) {
            if (j == 0) {
              headArray.push("id");
            } else {
              if (j < 3) {
                headArray.push(head[j].replace(" ", ""));
              } else {
                headArray.push(head[j]);
              }
            }
          }
        } else {
          if (head[0] !== "#") {
            let base = "{";

            for (let k = 0; k < head.length; k++) {
              let stringBase = `"${headArray[k]}": "${head[k]}"`;
              if (k != head.length - 1) {
                base += stringBase + ",";
              } else {
                base += stringBase;
              }
            }

            base += "}";

            newArrayData.push(JSON.parse(base));
          }
        }
      }

      return newArrayData;
    };

    console.log(analyzed());

    await page.screenshot({
      path: "./screenshots/page.webp",
      type: "webp",
    });

    await browser.close();
  }, 5000);
})();
