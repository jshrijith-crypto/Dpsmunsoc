import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const artifact = fileURLToPath(new URL("../", import.meta.url));
const tmp = join(artifact, "tmp");
await mkdir(tmp, { recursive: true });
const directory = await mkdtemp(join(tmp, "sheets-test-"));
try {
  const output = join(directory, "test.cjs");
  await build({
    absWorkingDir: artifact,
    entryPoints: ["test/google-sheets-sync.test.ts"],
    outfile: output,
    bundle: true,
    platform: "node",
    format: "cjs",
    external: ["mongoose", "express", "express-session", "pino", "pino-http", "cors", "xlsx", "zod"],
  });
  const result = spawnSync(process.execPath, ["--test", output], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(directory, { recursive: true, force: true });
}
