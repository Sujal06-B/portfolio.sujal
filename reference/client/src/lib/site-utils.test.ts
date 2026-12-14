import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  computePupilOffset,
  estimateProjectCost,
  filterBlogPosts,
  formatJstTime,
} from "./site-utils.ts";

describe("site-utils pure logic", () => {
  it("formats UTC dates accurately in Asia/Tokyo (JST, UTC+9)", () => {
    // 2026-11-05T07:34:00Z => 16:34 JST => 4:34 PM
    const res = formatJstTime(new Date("2026-11-05T07:34:00Z"));
    assert.equal(res.hours, "4");
    assert.equal(res.minutes, "34");
    assert.equal(res.period, "PM");
    assert.equal(res.formatted, "4:34 PM");
  });

  it("constrains eye pupil offset inside maxRadius", () => {
    assert.deepEqual(computePupilOffset(100, 100, 100, 100, 6), { x: 0, y: 0 });
    const farRight = computePupilOffset(900, 100, 100, 100, 6);
    assert.equal(farRight.x, 6);
    assert.equal(farRight.y, 0);
    const diag = computePupilOffset(400, 400, 100, 100, 5);
    const mag = Math.hypot(diag.x, diag.y);
    assert.ok(mag <= 5.01 && mag >= 4.95);
  });

  it("computes deterministic fixed-quote cost ranges", () => {
    const base = estimateProjectCost({
      category: "business",
      pages: 4,
      bilingual: false,
      onlineOrdering: false,
      bookingSystem: false,
      seoAeoSetup: false,
    });
    assert.equal(base.minUsd, 1500);
    assert.equal(base.maxUsd, 2400);
    assert.equal(base.weeksMin, 2);

    const restaurantFull = estimateProjectCost({
      category: "restaurant",
      pages: 8,
      bilingual: true,
      onlineOrdering: true,
      bookingSystem: true,
      seoAeoSetup: true,
    });
    assert.ok(restaurantFull.minUsd > base.minUsd);
    assert.ok(restaurantFull.maxUsd > restaurantFull.minUsd);
    assert.ok(restaurantFull.weeksMax > restaurantFull.weeksMin);
  });

  it("filters blog posts by category and free-text query", () => {
    const sample = [
      {
        id: "1",
        title: "Restaurant website cost",
        excerpt: "Real prices for online ordering.",
        category: "Restaurants",
        tags: ["Pricing"],
      },
      {
        id: "2",
        title: "AI search AEO guide",
        excerpt: "Get cited by ChatGPT.",
        category: "SEO and AI search",
        tags: ["ChatGPT"],
      },
    ];
    assert.equal(filterBlogPosts(sample, "All", "").length, 2);
    assert.equal(filterBlogPosts(sample, "Restaurants", "").length, 1);
    assert.equal(filterBlogPosts(sample, "All", "chatgpt").length, 1);
    assert.equal(filterBlogPosts(sample, "Restaurants", "chatgpt").length, 0);
  });
});
