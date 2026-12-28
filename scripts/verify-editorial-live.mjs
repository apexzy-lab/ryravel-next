import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const pages = [
  ["/the-return", "The journey ends."],
  ["/transformational-travel", "Transformational travel, designed around how you want to feel"],
  ["/luxury-travel-planning", "luxury travel"],
  ["/luxury-family-travel", "family"],
  ["/luxury-honeymoons", "honeymoon"],
  ["/luxury-wellness-retreats", "A private restorative journey"],
  ["/luxury-corporate-retreats", "Corporate retreats for teams"],
  ["/journeys/the-reset", "Three phases."],
];

let failed = false;
for (const [path, marker] of pages) {
  try {
    let response;
    for (let attempt = 0; attempt < 3; attempt++) {
      response = await fetch(`https://ryravel.com${path}?editorial-check=${Date.now()}`, { redirect: "follow", signal: AbortSignal.timeout(30000) });
      if (response.ok) break;
      await delay(1000);
    }
    const html = await response.text();
    assert.equal(response.status, 200, `HTTP ${response.status}`);
    assert.ok(html.includes(marker), `missing marker ${marker}`);
    assert.ok(html.includes("Primary navigation") || html.includes("primary-navigation") || html.includes("Ryravel home"), "shared header missing");
    assert.ok(html.includes("site-footer"), "shared footer missing");
    assert.ok(!html.includes("place this day's existing first-person narrative"), "unfinished placeholder visible");
    console.log(`PASS ${path} (${response.status})`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${path}: ${error.message}`);
  }
}

if (failed) process.exitCode = 1;
