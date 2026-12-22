import { resolve } from "path";
import { mkdirSync } from "fs";

export const OUTPUT_DIR_PATH = resolve("dist");

export function ensureDirExists(): void {
  mkdirSync(OUTPUT_DIR_PATH, { recursive: true });
}