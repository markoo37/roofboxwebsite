import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  getKlingVideoResult,
  getKlingVideoStatus,
  submitKlingVideo,
} from "../src/lib/fal-video.ts";

const originalFetch = globalThis.fetch;
const originalKey = process.env.FAL_KEY;
const input = { start_image_url: "https://example.com/image.jpg", prompt: "Slow camera movement." };
const job = {
  request_id: "mock-request",
  status_url: "https://queue.fal.run/fal-ai/kling-video/requests/mock-request/status",
  response_url: "https://queue.fal.run/fal-ai/kling-video/requests/mock-request",
};

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.FAL_KEY;
  else process.env.FAL_KEY = originalKey;
});

test("queue receipt survives submit and its exact URLs retrieve status and video", async () => {
  process.env.FAL_KEY = "mock-key";
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url: String(url), options });
    assert.equal(new Headers(options.headers).get("Authorization"), "Key mock-key");
    assert.equal(options.redirect, "error");
    if (options.method === "POST") {
      assert.equal(String(url), "https://queue.fal.run/fal-ai/kling-video/v3/pro/image-to-video");
      assert.deepEqual(JSON.parse(options.body), input);
      return Response.json({ ...job, status: "IN_QUEUE", queue_position: 0 });
    }
    return Response.json(String(url) === job.status_url
      ? { request_id: job.request_id, status: "COMPLETED" }
      : { video: { url: "https://fal.media/mock.mp4" } });
  };
  const receipt = await submitKlingVideo(input);
  assert.deepEqual(receipt, job);
  assert.equal((await getKlingVideoStatus(receipt)).status, "COMPLETED");
  assert.equal((await getKlingVideoResult(receipt)).video.url, "https://fal.media/mock.mp4");
  assert.deepEqual(calls.slice(1).map(({ url }) => url), [job.status_url, job.response_url]);
});

test("untrusted receipt URLs are rejected before any authorized fetch", async () => {
  process.env.FAL_KEY = "mock-key";
  globalThis.fetch = async () => { assert.fail("Credentials must not be sent"); };
  for (const url of ["https://queue.fal.run.evil.example/status", "http://queue.fal.run/status", "https://user@queue.fal.run/status"]) {
    await assert.rejects(getKlingVideoStatus({ ...job, status_url: url }), /Refusing/);
    await assert.rejects(getKlingVideoResult({ ...job, response_url: url }), /Refusing/);
  }
});

test("invalid image-to-video inputs and missing credentials make no requests", async () => {
  globalThis.fetch = async () => { assert.fail("Invalid input must not be submitted"); };
  for (const invalid of [{ prompt: "Move" }, { ...input, multi_prompt: [{ prompt: "Move" }] }, { ...input, duration: 5 }]) {
    await assert.rejects(submitKlingVideo(invalid));
  }
  delete process.env.FAL_KEY;
  await assert.rejects(submitKlingVideo(input), /FAL_KEY is missing/);
});

test("403, transient HTTP errors, and uncertain transport failures never resubmit", async () => {
  process.env.FAL_KEY = "mock-key";
  for (const failure of [403, 503, "network"]) {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts++;
      if (failure === "network") throw new TypeError("fetch failed", { cause: { code: "ECONNRESET" } });
      return Response.json({ detail: failure === 403 ? "User is locked: Exhausted balance" : "Unavailable" }, { status: failure });
    };
    await assert.rejects(submitKlingVideo(input), failure === 403 ? /Exhausted balance/ : /Unavailable|fetch failed/);
    assert.equal(attempts, 1);
  }
});
