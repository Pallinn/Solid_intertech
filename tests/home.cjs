require("node:fs").mkdirSync(".dist",{recursive:true});
const { chromium } = require("playwright"),
  sharp = require("sharp"),
  assert = require("node:assert"),
  app = require("next")({ dev: false,dir:process.env.TEST_DIR||"." });
app.prepare().then(() =>
  require("http")
    .createServer(app.getRequestHandler())
    .listen(0, "127.0.0.1", async function () {
      const browser = await chromium.launch({ channel: "chrome" });
      try {
        const page = await browser.newPage({
          baseURL: "http://127.0.0.1:" + this.address().port,
          viewport: { width: 1440, height: 940 },
        });
        page.setDefaultTimeout(5000);
        page.setDefaultTimeout(6000);let issues = [];
        page.on("pageerror", (e) => issues.push(e.message));
        await page.route("https://**/*", (r) => r.abort());
        async function shot(name, fullPage = false) {
          const buf = await page.screenshot({
            path: "screenshots/" + name + ".png",
            fullPage,
          });
          await sharp(buf)
            .resize(name === "mobile" ? 240 : name === "full" ? 350 : 650)
            .png()
            .toFile(".dist/" + name + ".png");
        }
        await page.goto("/");
        await shot("home");
        await shot("full", true);
        await page.hover(".explore>a");
        await page.waitForSelector("#exploreList");
        await shot("menu");
        await page.click('#exploreList a[href="/products?type=submersible"]');
        await page.locator(".productGrid a").first().click();
        await page.waitForURL("**/product-1?*");
        await page.click('main a[href*="topic="]');
        await page.waitForSelector("input[name=subject]");
        assert(await page.inputValue("input[name=subject]"));
        await page.goto("/products");
        await page.fill(".searchBox input", "Air Blower");
        await page.waitForFunction(
          () => document.querySelectorAll(".productGrid a").length === 1,
        );
        await page.goto("/catalog");
        assert.equal(await page.locator(".sheet>a").count(), 6);
        for (const width of [320, 390, 768, 1024, 1120, 1440, 1920]) {
          await page.setViewportSize({ width, height: 840 });
          await page.goto("/");
          if (width === 390) {
            await shot("mobile");
            await page.click("[aria-controls=menu]");
            await page.click(".explore button");
            await page.click('#exploreList a[href="/products?type=blower"]');
            await page.waitForURL("**/products?type=blower");
            await page.goto("/");
          }
          if (
            await page.evaluate(
              () => document.documentElement.scrollWidth > innerWidth,
            )
          )
            issues.push(width);
        }
        await page.click("button[lang=en]");
        await page.waitForSelector("html[lang=en]");
        console.log(
          await page
            .locator("main")
            .innerText()
            .then((x) =>
              x
                .split("\n")
                .filter((t) => /[ก-๙]/.test(t))
                .slice(0, 4),
            ),
        );
        console.log(issues);
        assert.equal(issues.length, 0);
        await browser.close();
        process.exit(0);
      } catch (e) {
        console.error(e);
        await browser.close();
        process.exit(1);
      }
    }),
);
