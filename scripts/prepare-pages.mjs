import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve("dist-pages");
const entry = resolve(output, "index.html");

for (const route of ["find", "offer"]) {
  const directory = resolve(output, route);
  await mkdir(directory, { recursive: true });
  await copyFile(entry, resolve(directory, "index.html"));
}

await copyFile(entry, resolve(output, "404.html"));
await writeFile(resolve(output, ".nojekyll"), "");
