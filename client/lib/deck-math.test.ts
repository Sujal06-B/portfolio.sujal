import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  arrived,
  clamp01,
  computeAboveCount,
  computeCardMetrics,
  easeOut,
  host,
} from "./deck-math.ts";

describe("deck-math pure calculations", () => {
  it("strips protocol and trailing slash in host()", () => {
    assert.equal(host("https://aakashmehra.com/"), "aakashmehra.com");
    assert.equal(host("http://troosetours.com"), "troosetours.com");
    assert.equal(host("https://sub.example.co.nz/"), "sub.example.co.nz");
  });

  it("clamps numbers to [0, 1] and applies cubic easeOut", () => {
    assert.equal(clamp01(-0.5), 0);
    assert.equal(clamp01(0.4), 0.4);
    assert.equal(clamp01(2.3), 1);
    assert.equal(easeOut(0), 0);
    assert.equal(easeOut(1), 1);
    assert.ok(easeOut(0.5) > 0.5);
  });

  it("computes card arrival progress across deck scroll", () => {
    // Card 0 is always landed
    assert.equal(arrived(0, 0, 7), 1);
    assert.equal(arrived(0, 1, 7), 1);
    // Card 1 starts at 0 and lands before card 2 begins
    assert.equal(arrived(1, 0, 7), 0);
    assert.equal(arrived(1, 0.2, 7), 1);
    // Last card arrives at progress = 1
    assert.equal(arrived(6, 0, 7), 0);
    assert.equal(arrived(6, 1, 7), 1);
  });

  it("caps stacked cards above count at 3", () => {
    assert.equal(computeAboveCount(0, 0, 7), 0);
    assert.equal(computeAboveCount(0, 1, 7), 3);
    assert.equal(computeAboveCount(6, 1, 7), 0);
  });

  it("computes consistent 3D card transform metrics", () => {
    const startCard0 = computeCardMetrics(0, 0, 4);
    assert.equal(startCard0.ySvh, 0);
    assert.equal(startCard0.rotateX, 0);
    assert.equal(startCard0.scale, 1);
    assert.equal(startCard0.blurPx, 0);
    assert.equal(startCard0.dimOpacity, 0);
    assert.equal(startCard0.stillYSvh, 0);

    const endCard0 = computeCardMetrics(0, 1, 4);
    assert.equal(endCard0.ySvh, -15);
    assert.equal(endCard0.rotateX, 15);
    assert.ok(Math.abs(endCard0.scale - 0.85) < 1e-6);
    assert.ok(Math.abs(endCard0.dimOpacity - 0.45) < 1e-6);

    const hiddenCard3 = computeCardMetrics(3, 0, 4);
    assert.equal(hiddenCard3.ySvh, 108);
    assert.equal(hiddenCard3.stillYSvh, 110);
  });
});
