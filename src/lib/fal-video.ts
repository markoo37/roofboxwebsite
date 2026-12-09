import "server-only";

import { createFalClient, type OutputType, type QueueStatus } from "@fal-ai/client";
import type { KlingVideoV3ProImageToVideoInput } from "@fal-ai/client/endpoints";

export const KLING_VIDEO_MODEL = "fal-ai/kling-video/v3/pro/image-to-video";
export type KlingVideoInput = Omit<KlingVideoV3ProImageToVideoInput, "start_image_url"> & {
  start_image_url: string;
};
export type KlingVideoOutput = OutputType<typeof KLING_VIDEO_MODEL>;

/** Persist this receipt: a new submit creates a new billable generation. */
export interface KlingVideoJob {
  request_id: string;
  status_url: string;
  response_url: string;
}

function credentials() {
  const key = process.env.FAL_KEY?.trim();
  if (!key) throw new Error("FAL_KEY is missing from the server environment.");
  return key;
}

function falQueueUrl(value: string) {
  const url = new URL(value);
  if (url.origin !== "https://queue.fal.run" || url.username || url.password) {
    throw new Error("Refusing a queue URL outside https://queue.fal.run.");
  }
  return url;
}

export function validateKlingVideoInput(input: unknown): asserts input is KlingVideoInput {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("The model input must be a JSON object.");
  }
  const value = input as Record<string, unknown>;
  if (typeof value.start_image_url !== "string" || !value.start_image_url.trim()) {
    throw new Error("start_image_url is required.");
  }
  const image = new URL(value.start_image_url);
  if (!["https:", "http:", "data:"].includes(image.protocol)) {
    throw new Error("start_image_url must be an HTTP(S) URL or a data URI.");
  }
  const hasPrompt = typeof value.prompt === "string" && value.prompt.trim().length > 0;
  const hasShots = Array.isArray(value.multi_prompt) && value.multi_prompt.length > 0;
  if (hasPrompt === hasShots) {
    throw new Error("Provide exactly one of prompt or non-empty multi_prompt.");
  }
  if (value.duration !== undefined && !/^(?:[3-9]|1[0-5])$/.test(String(value.duration))) {
    throw new Error("duration must be a string from \"3\" to \"15\".");
  }
  if (value.duration !== undefined && typeof value.duration !== "string") {
    throw new Error("duration must be a string.");
  }
  if (value.cfg_scale !== undefined && (typeof value.cfg_scale !== "number" || !Number.isFinite(value.cfg_scale) || value.cfg_scale < 0 || value.cfg_scale > 1)) {
    throw new Error("cfg_scale must be a number between 0 and 1.");
  }
  for (const field of ["generate_audio", "enable_safety_checker"]) {
    if (value[field] !== undefined && typeof value[field] !== "boolean") {
      throw new Error(`${field} must be a boolean.`);
    }
  }
}

/** Submits once. On a network error, investigate before submitting again. */
export async function submitKlingVideo(input: KlingVideoInput): Promise<KlingVideoJob> {
  validateKlingVideoInput(input);
  credentials();
  const client = createFalClient({
    credentials,
    retry: { maxRetries: 0 },
    // The SDK's queue overrides maxRetries. Convert failures to plain errors
    // without transport causes so its retry/fallback layers cannot resubmit.
    fetch: async (url, options) => {
      try {
        const response = await fetch(url, { ...options, redirect: "error" });
        if (!response.ok) await throwFalError(response);
        return response;
      } catch (error) {
        throw new Error(error instanceof Error ? error.message : "fal submission failed.");
      }
    },
  });
  const job = await client.queue.submit(KLING_VIDEO_MODEL, {
    input,
    abortSignal: AbortSignal.timeout(30_000),
  });
  falQueueUrl(job.status_url);
  falQueueUrl(job.response_url);
  return {
    request_id: job.request_id,
    status_url: job.status_url,
    response_url: job.response_url,
  };
}

async function throwFalError(response: Response): Promise<never> {
  const body = await response.json().catch(() => null);
  const reason = body?.detail ?? body?.message ?? body?.error ?? response.statusText;
  throw new Error(`fal (${response.status}): ${typeof reason === "string" ? reason : JSON.stringify(reason)}`);
}

async function readQueue<T>(value: string): Promise<T> {
  // Validate before attaching credentials; never follow redirects with the key.
  const url = falQueueUrl(value);
  const response = await fetch(url, {
    headers: { Authorization: `Key ${credentials()}` },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) await throwFalError(response);
  return await response.json() as T;
}

export function getKlingVideoStatus(job: KlingVideoJob) {
  return readQueue<QueueStatus & { error?: string }>(job.status_url);
}

export function getKlingVideoResult(job: KlingVideoJob) {
  return readQueue<KlingVideoOutput>(job.response_url);
}
