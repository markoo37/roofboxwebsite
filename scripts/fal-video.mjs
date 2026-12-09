import nextEnv from "@next/env";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const [command, filename] = process.argv.slice(2);

if (!["submit", "status", "result", "validate"].includes(command) || !filename) {
  console.log("Usage: npm run fal:video -- <validate|submit> input.json");
  console.log("       npm run fal:video -- <status|result> .fal/jobs/<request-id>.json");
  process.exitCode = command === "--help" ? 0 : 1;
} else {
  nextEnv.loadEnvConfig(root, true);
  const api = await import("../src/lib/fal-video.ts");
  try {
    const input = JSON.parse(await readFile(resolve(filename), "utf8"));
    if (command === "validate") {
      api.validateKlingVideoInput(input);
      console.log("Input is valid locally. No API request was made; fal validates the full schema on submission.");
    } else if (command === "submit") {
      const job = await api.submitKlingVideo(input);
      // Print the receipt before writing, so it survives even a local disk error.
      console.log(JSON.stringify(job, null, 2));
      if (!/^[a-zA-Z0-9_-]+$/.test(job.request_id)) throw new Error("Unexpected request ID; save the printed receipt manually.");
      const path = resolve(root, ".fal", "jobs", `${job.request_id}.json`);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, JSON.stringify(job, null, 2) + "\n", { flag: "wx" });
      console.log(`Job saved to ${path}`);
    } else {
      const result = command === "status"
        ? await api.getKlingVideoStatus(input)
        : await api.getKlingVideoResult(input);
      console.log(JSON.stringify(result, null, 2));
    }
  } catch (error) {
    // Avoid dumping SDK request objects, which can contain authorization headers.
    console.error(error instanceof Error ? error.message : "fal command failed.");
    if (command === "submit") console.error("Do not resubmit an uncertain request. Check the fal dashboard first.");
    process.exitCode = 1;
  }
}
