#!/usr/bin/env node
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

export function validate(root) {
  root = realpathSync(root);
  const features = path.join(root, "docs", "features");
  const errors = [];
  let count = 0;
  function visit(dir) {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, item.name);
      if (item.isDirectory()) visit(file);
      else if (
        item.isFile() &&
        (item.name.endsWith(".paths.yaml") ||
          item.name === "implementation-paths.yaml")
      )
        check(file);
    }
  }
  function check(file) {
    count++;
    const label = path.relative(root, file);
    const fail = (message) => errors.push(`${label}: ${message}`);
    const owner =
      path.basename(file) === "implementation-paths.yaml"
        ? path.join(path.dirname(file), "README.md")
        : file.slice(0, -".paths.yaml".length) + ".md";
    if (!existsSync(owner) || !statSync(owner).isFile())
      fail("corresponding module document is missing");
    const doc = parseDocument(readFileSync(file, "utf8"), { uniqueKeys: true });
    if (doc.errors.length) {
      fail(`invalid YAML: ${doc.errors.map((e) => e.message).join("; ")}`);
      return;
    }
    let data;
    try {
      data = doc.toJS({ maxAliasCount: 100 });
    } catch (e) {
      fail(`invalid YAML: ${e.message}`);
      return;
    }
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      Object.keys(data).sort().join(",") !== "evidence_paths,source_paths"
    ) {
      fail("expected only source_paths and evidence_paths");
      return;
    }
    for (const key of ["source_paths", "evidence_paths"]) {
      if (!Array.isArray(data[key])) {
        fail(`${key} must be a list`);
        continue;
      }
      for (const entry of data[key]) {
        if (
          typeof entry !== "string" ||
          !entry.trim() ||
          path.isAbsolute(entry) ||
          entry.split(/[\\/]/).includes("..")
        ) {
          fail(`${key} contains an invalid repository-relative path`);
          continue;
        }
        const target = path.resolve(root, entry);
        if (!existsSync(target)) {
          fail(`${key} path does not exist: ${entry}`);
          continue;
        }
        const resolved = realpathSync(target);
        if (resolved !== root && !resolved.startsWith(root + path.sep))
          fail(`${key} path resolves outside the repository: ${entry}`);
      }
    }
  }
  if (existsSync(features)) visit(features);
  return { count, errors };
}

if (
  process.argv[1] &&
  realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
) {
  try {
    const { count, errors } = validate(path.resolve(process.argv[2] || "."));
    for (const error of errors) console.error(error);
    console.log(`Checked ${count} manifest(s); ${errors.length} error(s).`);
    if (errors.length) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
