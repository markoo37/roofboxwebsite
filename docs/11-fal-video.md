# fal / Kling video integration

Model: `fal-ai/kling-video/v3/pro/image-to-video`.

The local server key is stored in the ignored `.env.local` file as `FAL_KEY`.
Next.js loads it automatically; the local command uses Next's environment loader
in development mode. Never use a `NEXT_PUBLIC_` prefix for this key.

## Local commands

Requires Node 22.6+ with native TypeScript stripping (tested with Node 22.15).

```sh
# Local input checks only: no API request or charge.
npm run fal:video -- validate examples/kling-video.json

# Submits a billable generation. Edit the image URL and prompt first.
npm run fal:video -- submit examples/kling-video.json

# Use the receipt path printed by submit; these commands never resubmit.
npm run fal:video -- status .fal/jobs/REQUEST_ID.json
npm run fal:video -- result .fal/jobs/REQUEST_ID.json
```

Submission prints and saves `request_id`, `status_url`, and `response_url` under
the ignored `.fal/jobs/` directory. Keep that receipt. Check status until
`COMPLETED`, then retrieve the result; `video.url` is the generated video.
If the completed status contains an error, report it instead of treating it as
a successful generation. A timeout or lost submit response is uncertain: check
the fal dashboard before submitting again. Requests are never automatically
resubmitted, including after HTTP 403 responses.

The example uses a public sample image, five seconds, and audio off. No video
is generated during installation or validation. Actual generation requires
[fal credits](https://fal.ai/dashboard/usage-billing/credits).

## Model input

Supply `start_image_url` and exactly one of `prompt` or `multi_prompt`.
Use a public image URL accessible to fal, a fal storage URL, or a data URI;
`/images/example.jpg` and localhost URLs are not accessible to the remote model.
Images must meet the model's size and aspect-ratio limits (at least 300×300,
up to 50 MB, aspect ratio 0.4–2.5).

Optional fields include `end_image_url`, `duration` (a string from `"3"` to
`"15"`), `generate_audio` (model default: true), `negative_prompt`, `cfg_scale`
(0–1), `shot_type`, `elements`, and `enable_safety_checker`. The example sets
audio off explicitly. The SDK supplies the complete input/output types; local
validation checks the main required fields and basic options, and fal validates
the complete model schema.

See the [model schema](https://fal.ai/models/fal-ai/kling-video/v3/pro/image-to-video/llms.txt)
and [setup guide](https://fal.ai/get-started.md).

## Server code

`src/lib/fal-video.ts` is guarded by `server-only`. Import it from Next.js
server code, such as a protected owner/admin action or background job:

```ts
import { submitKlingVideo, getKlingVideoStatus, getKlingVideoResult } from "@/lib/fal-video";

const job = await submitKlingVideo({
  start_image_url: "https://your-public-host.example/roofbox.jpg",
  prompt: "A slow camera move around the car, with subtle natural motion.",
  duration: "5",
  generate_audio: false,
});
// Persist job in your own storage before returning from the server action.
const status = await getKlingVideoStatus(job);
if (status.status === "COMPLETED" && !status.error) {
  const result = await getKlingVideoResult(job);
  console.log(result.video.url);
}
```

The helper uses the returned queue URLs after checking their exact fal origin,
keeps credentials on the server, and rejects redirects. The landing page does
not expose an anonymous endpoint that can submit paid generations.

This configures the local checkout. For a hosted backend, create a separate
deployment key and store it as `FAL_KEY` in the hosting provider's server secret
settings. Restart the Next.js process after changing environment variables.

## Offline verification

```sh
npx tsc --noEmit
npm run lint -- src/lib/fal-video.ts scripts/fal-video.mjs tests/fal-video.test.mjs
node --experimental-strip-types --conditions=react-server --test tests/fal-video.test.mjs
```

Tests mock all fal requests. They do not verify account access, billing, or a
completed generation.
