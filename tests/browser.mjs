// Run after npm run build with a Playwright Chromium installation.
// Requests are intercepted before navigation. Only the local preview is contacted.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 4591, strictPort: true },
  build: { outDir: process.env.TEST_DIST || "dist" } });
const origin = "http://127.0.0.1:4591";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  page.setDefaultTimeout(15000);
  const errors = [];
  const calls = [];
  const grant = "g".repeat(43);
  const admin = "test-admin-token";
  let mode = "";
  let releaseAnswer;
  let downloads = 0;
  const dates = [];
  const surah = { name: "سُورَةُ ٱلۡفَاتِحَةِ", englishName: "Example", englishNameTranslation: "Sample", revelationType: "Meccan", numberOfAyahs: 1 };
  page.on("pageerror", err => { errors.push(err.message); console.error(err.message); });
  await page.route("**/*", async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) return route.continue();
    const path = url.pathname;
    const reply = (json, status = 200) => route.fulfill({ status, json, headers: { "access-control-allow-origin": "*" } });
    if (url.hostname.endsWith(".hf.space")) {
      const body = request.postDataJSON();
      calls.push({ path, auth: request.headers().authorization, body });
      if (path === "/eligibility/adult") return reply({ token: grant, expiresAt: Date.now() + 600000, assurance: "self_declared_adult" }, 201);
      if (mode === "limit" && ["/fatwa/", "/hadith/"].includes(path)) return reply({ detail: { code: "AI_DAILY_LIMIT" } }, 429);
      if (mode === "review" && ["/fatwa/", "/hadith/"].includes(path)) return reply({}, 422);
      if (path === "/fatwa/") {
        if (mode === "pending") {
          await new Promise(resolve => { releaseAnswer = resolve; });
          return reply({ success: true, data: { text: "Late answer" } });
        }
        if (mode === "sources") return reply({ success: true, data: {
          text: "AI-generated explanation\nTest response\n\nRetrieved source excerpts\nS1: Source text",
          resources: ["https://example.org/test", "https://example.org/test", "http://example.org", "https://"]
        } });
        if (mode === "warming") return reply({ detail: { code: "AI_WARMING_UP" } }, 503);
        if (mode === "expired") return reply({}, 401);
        if (mode === "busy") return reply({}, 503);
        return reply({ success: true, data: { text: "Sample answer", resources: ["https://example.org/source"] } });
      }
      if (path === "/hadith/") return reply({ success: true, data: body.offset
        ? { result: [{ hadith_id: 8, title: "Another narration" }] }
        : { result: [{ hadith_id: 7, title: "Sample narration" }], next_offset: 1 } });

      if (path === "/auth/login") {
        if (mode === "offline") return route.abort();
        return reply({ success: true, data: { token: admin, shortData: { id: 2, username: "tester", is_admin: true } } }, 201);
      }
      if (path === "/track-event/") return reply({ success: true, data: [{ metadata: { name: "Test section" }, created_at: new Date().toISOString() }] });
      if (path === "/auth/update") return mode === "reject" ? reply({}, 400) : reply({ success: true, data: { success: true, shortData: [{ id: 2 }] } });
      if (path === "/learn") return reply([{ id: 1, type: "quran", title: "Published lesson", content: "Lesson", link: "https://example.org/" }]);
      if (path === "/compare/question" && request.method() === "POST") return reply({ id: 123 }, 201);
      if (path === "/compare/answer") return body.title === "Second" && mode === "partial"
        ? reply({}, 400) : reply({ id: 80 }, 201);
      if (path === "/compare/question/123/answers") return reply([{ title: "Answer", answer: "A response", discussion: "Explanation", refs: ["https://example.org/reference"] }]);
      if (path === "/compare/question" && mode === "populated") return reply([{ id: 123, title: "A question", brief: "Brief" }]);
      if (path === "/compare/question") return mode === "busy" ? reply({ detail: "busy" }, 503) : reply([]);
    }
    if (url.hostname === "raw.githubusercontent.com" && path.endsWith("eng-bukhari.json")) {
      downloads++;
      return mode === "offline" ? route.abort() : reply({ hadiths: [
        { text: "Sample kindness", hadithnumber: 1 }, { text: "Example generosity", hadithnumber: 2 }
      ] });
    }
    if (url.hostname === "alfurqan.online" && path.endsWith("/reciters")) return reply({ reciters: [{ id: 20, name: "Demo reciter" }] });
    if (url.hostname === "api.alquran.cloud") {
      if (path === "/v1/surah") return reply({ data: [{ ...surah, number: 1 }] });
      if (path === "/v1/edition/language/en") return reply({ data: [
        { language: "en", type: "translation", format: "audio", identifier: "wrong" },
        { language: "en", type: "translation", format: "text", identifier: "en.sahih" }
      ] });
      const [, , , id, edition] = path.split("/");
      if (mode === "offline" && !edition) return route.abort();
      const text = (edition === "en.sahih" ? "Translated verse " : "النص ") + id;
      return reply({ data: { ...surah, number: Number(id), ayahs: [{ number: 1, numberInSurah: 1, text }] } });
    }
    if (url.hostname === "get.geojs.io") return reply({ city: "Amman", country: "Jordan", timezone: "Asia/Amman" });
    if (url.hostname === "api.aladhan.com") {
      dates.push(path.split("/").at(-1));
      if (dates.length > 1) await new Promise(resolve => setTimeout(resolve, 1300));
      return reply({ data: { timings: { Fajr: dates.length === 1 ? "04:00" : "04:01", Dhuhr: "12:00", Asr: "15:00", Maghrib: "18:00", Isha: "20:00" }, meta: { timezone: "Asia/Amman" } } });
    }
    if (url.hostname === "api.rss2json.com") return reply({ items: [] });
    if (url.hostname === "translate.googleapis.com") return reply([[[url.searchParams.get("q")]]]);
    return route.abort();
  });
  const go = path => page.goto(origin + path);
  const button = name => page.getByRole("button", { name, exact: true });
  const see = text => page.getByText(text, { exact: true }).first().waitFor();
  const last = path => calls.filter(call => call.path === path).at(-1);
  await go("/global-islam-ai");
  const confirm = button("I confirm I am 18 or older");
  await confirm.waitFor();
  assert.equal(calls.length, 0);
  await confirm.click();
  const field = page.locator('#gia-question');
  await page.setViewportSize({ width: 1024, height: 768 });
  await button("Toggle menu").waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 1024);
  await page.locator("#gia-samples button").first().click();
  assert.ok((await field.inputValue()).length > 0);
  await field.press("Shift+Enter");
  assert.ok((await field.inputValue()).includes("\n"));
  assert.equal(last("/fatwa/"), undefined);
  mode = "pending";
  const sent = page.waitForRequest(req => req.url().endsWith("/fatwa/") && req.method() === "POST");
  await field.press("Enter");
  await sent;
  await button("Stop").click();
  assert.equal(await field.isEnabled(), true);
  mode = "sources";
  await field.fill("Show sources");
  await field.press("Enter");
  await see("Test response");
  assert.equal(calls.filter(c => c.path === "/fatwa/").length, 2);
  releaseAnswer();
  await page.locator(".gia-excerpts summary").click();
  await see("S1: Source text");
  assert.equal(await page.locator(".gia-links a").count(), 1);
  assert.equal(await page.locator(".gia-links a").getAttribute("href"), "https://example.org/test");
  await button("New question").click();
  assert.equal(await field.inputValue(), "");
  mode = "limit";
  await field.fill("Question after limit");
  await field.press("Enter");
  await see("Daily AI limit reached");
  assert.equal(await button("Ask AI").isDisabled(), true);
  await page.getByRole("link", { name: "Search Hadith without AI" }).click();
  await page.waitForURL("**/home?mode=normal");
  console.log("PASS tablet navigation, editable suggestions, stop, excerpts, source links and quota fallback");
  await page.setViewportSize({ width: 1280, height: 800 });
  mode = "";
  await go("/global-islam-ai");
  await confirm.click();
  await field.fill("A question");
  await field.press("Enter");
  await see("Sample answer");
  await page.locator('a[href="https://example.org/source"]').waitFor();
  assert.deepEqual(last("/fatwa/").body, { query: "A question", language: "en" });
  assert.equal(last("/fatwa/").auth, "Bearer " + grant);
  mode = "busy";
  await field.press("Enter");
  await see("The service is temporarily unavailable. Please try again later.");
  mode = "warming";
  await field.press("Enter");
  await see("AI is starting. Try again in about a minute.");
  mode = "expired";
  await field.press("Enter");
  await confirm.waitFor();
  console.log("PASS adult confirmation, AI body, short references, unavailable service and expiry");
  mode = "";
  await go("/home?mode=advanced");
  await confirm.click();
  const advanced = page.getByRole("textbox", { name: "Search Hadith Collections" });
  await advanced.fill(" ");
  await advanced.press("Enter");
  await see("Select a category or enter a topic.");
  assert.equal(last("/hadith/"), undefined);
  await advanced.fill("kindness");
  await advanced.press("Enter");
  await see("Sample narration");
  assert.equal(last("/hadith/").body.query, "kindness");
  mode = "review";
  await advanced.fill("family");
  await advanced.press("Enter");
  await see("The request or response did not pass the safety check. Try a more specific question.");
  assert.equal(await page.getByText("Sample narration").count(), 0);
  mode = "";
  await button("Search").last().click();
  await see("Sample narration");
  assert.equal(last("/hadith/").auth, "Bearer " + grant);
  assert.ok(!("offset" in last("/hadith/").body));
  await button("Show more results").click();
  await see("Another narration");
  await see("Sample narration");
  assert.equal(last("/hadith/").body.offset, 1);
  assert.equal(await button("Show more results").count(), 0);
  mode = "limit";
  await advanced.fill("prayer");
  await advanced.press("Enter");
  await see("Daily AI limit reached");
  await see("Advanced search resets at 00:00 UTC. Keyword search is still available.");
  await page.getByRole("link", { name: "Use normal search without AI" }).click();
  await page.waitForURL("**/home?mode=normal");
  await page.locator('select option[value="bukhari"]').first().waitFor({ state: "attached" });
  mode = "";
  console.log("PASS advanced Hadith, pagination, safety errors and daily limit fallback");
  await go("/signin");
  assert.equal(last("/track-event/"), undefined);
  await page.getByPlaceholder("Username").fill("tester");
  await page.getByPlaceholder("Password", { exact: true }).fill("test-password");
  mode = "offline";
  await button("Sign In").click();
  await see("Cannot reach the service. Please try again.");
  mode = "";
  await button("Sign In").click();
  await page.waitForURL("**/dashboard/overview");
  await see("Test section");
  assert.equal(last("/track-event/").auth, "Bearer " + admin);
  await page.getByText("Settings", { exact: true }).first().click();
  await page.getByPlaceholder("Enter new password").fill("short-test");
  await button("Update Password").click();
  await see("Use at least 12 characters and at most 72 UTF-8 bytes.");
  assert.equal(last("/auth/update"), undefined);
  await page.getByPlaceholder("Enter new password").fill("sample-new-password");
  mode = "reject";
  await button("Update Password").click();
  await see("Please check the submitted details.");
  assert.equal(last("/auth/update").auth, "Bearer " + admin);
  assert.equal(last("/auth/update").body.id, 2);
  assert.equal(await page.getByText("Your password has been updated.").count(), 0);
  mode = "";
  await button("Update Password").click();
  await see("Your password has been updated.");
  await page.getByText("Comparative Religion Questions", { exact: true }).first().click();
  await button("+ Add question").click();
  await page.getByPlaceholder("Enter question title...").fill("A question");
  await page.getByPlaceholder("Write a brief description...").fill("Brief");
  for (const name of ["First", "Second"]) {
    await button("+ Add Religion").click();
    await page.getByPlaceholder("Religion Name").last().fill(name);
    await button("Show Details").click();
    await page.getByPlaceholder("Answer", { exact: true }).last().fill("A response");
    await page.getByPlaceholder("Discussion").last().fill("Explanation");
  }
  mode = "partial";
  await button("Save Question").click();
  await button("Retry answers").waitFor();
  assert.equal(last("/compare/answer").auth, "Bearer " + admin);
  mode = "";
  await button("Retry answers").click();
  await see("Question and answers saved.");
  assert.equal(calls.filter(c => c.path === "/compare/question" && c.body?.title).length, 1);
  assert.deepEqual(calls.filter(c => c.path === "/compare/answer").map(c => c.body.title), ["First", "Second", "Second"]);
  console.log("PASS partial CMS save retries only the failed answer");
  await page.reload();
  await page.waitForURL("**/signin");
  console.log("PASS sign-in recovery, analytics, rejected and confirmed updates");
  await go("/learn/quran");
  await see("Published lesson");
  mode = "busy";
  await go("/religion-comparison");
  await button("Try again").waitFor();
  mode = "";
  await button("Try again").click();
  await button("Try again").waitFor({ state: "detached" });
  mode = "populated";
  await go("/religion-comparison");
  await button("Select language").first().click();
  await page.getByText("العربية", { exact: true }).first().click();
  await page.getByText("A question", { exact: true }).first().click();
  await see("A response");
  await page.locator('a[href="https://example.org/reference"]').waitFor();
  mode = "";
  console.log("PASS CMS lessons, comparison errors and translated references");
  assert.equal(last("/track-event/track"), undefined);
  await go("/home");
  mode = "offline";
  const normal = page.locator("input").first();
  await normal.fill("kindness");
  await button("Search").last().click();
  await button("Try again").waitFor();
  mode = "";
  await button("Try again").click();
  await see("Sample kindness...");
  await normal.fill("generosity");
  await normal.press("Enter");
  await see("Example generosity...");
  assert.equal(downloads, 2);
  console.log("PASS normal search retry and reuse of a downloaded book");
  await go("/article/invalid");
  await see("Article unavailable.");
  await go("/quran");
  const example = page.getByText("Example", { exact: true }).first();
  await example.waitFor();
  const query = page.locator("input").first();
  for (const term of ["الفاتحة", "  ex-ample ", "Sample", "1"]) {
    await query.fill("missing");
    await example.waitFor({ state: "detached" });
    await query.fill(term);
    await example.waitFor();
  }
  mode = "offline";
  await go("/quran/surah/12");
  await button("Try again").waitFor();
  mode = "";
  await button("Try again").click();
  await see("Translated verse 12");
  await page.getByText("النص 12").first().waitFor();
  await see("Demo reciter");
  await button("Next surah").click();
  await see("Translated verse 13");
  await go("/quran/surah/113");
  await button("Next surah").click();
  await see("Translated verse 114");
  assert.ok(await button("Next surah").isDisabled());
  console.log("PASS unknown article, Quran list, direct reader, retry, reciter and navigation");
  await go("/global-islam-ai");
  await button("Select language").first().click();
  await page.getByText("العربية", { exact: true }).first().click();
  await page.getByRole("button", { name: /أؤكد/ }).click();
  await field.fill("ما معنى الرحمة؟");
  await field.press("Enter");
  await see("Sample answer");
  assert.deepEqual(last("/fatwa/").body, { query: "ما معنى الرحمة؟", language: "ar" });
  mode = "review";
  await field.press("Enter");
  await see("لم يجتز الطلب أو الرد فحص السلامة. جرّب سؤالًا أكثر تحديدًا.");
  mode = "";
  console.log("PASS Arabic AI request and bilingual safety errors");
  await page.clock.setFixedTime(new Date("2026-12-29T19:25:00Z"));
  await go("/prayers");
  await see("04:01");
  assert.deepEqual(dates, ["29-12-2026", "30-12-2026"]);
  console.log("PASS city timezone and one slow request after Isha");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
