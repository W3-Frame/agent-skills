import { test } from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { validate } from "./validate-manifests.mjs";

function fixture(fn) {
  const root = mkdtempSync(path.join(tmpdir(), "w3-docs-"));
  try {
    mkdirSync(path.join(root, "docs/features/accounts"), { recursive: true });
    fn(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
function put(root, file, content) {
  writeFileSync(path.join(root, file), content);
}

test("accepts both module layouts and empty evidence lists", () =>
  fixture((root) => {
    put(root, "docs/features/accounts.md", "# Accounts");
    put(root, "docs/features/accounts/README.md", "# Accounts");
    put(
      root,
      "docs/features/accounts.paths.yaml",
      "source_paths: [docs/features/accounts.md]\nevidence_paths: []\n",
    );
    put(
      root,
      "docs/features/accounts/implementation-paths.yaml",
      "source_paths: []\nevidence_paths: []\n",
    );
    assert.deepEqual(validate(root), { count: 2, errors: [] });
  }));
test("reports missing owners, paths, malformed YAML and incorrect schema", () =>
  fixture((root) => {
    put(
      root,
      "docs/features/one.paths.yaml",
      "source_paths: [missing]\nevidence_paths: []\n",
    );
    put(root, "docs/features/two.paths.yaml", "source_paths: [\n");
    put(
      root,
      "docs/features/three.paths.yaml",
      "source_paths: nope\nevidence_paths: []\n",
    );
    const { errors } = validate(root);
    assert.ok(errors.some((e) => e.includes("module document is missing")));
    assert.ok(errors.some((e) => e.includes("path does not exist")));
    assert.ok(errors.some((e) => e.includes("invalid YAML")));
    assert.ok(errors.some((e) => e.includes("must be a list")));
  }));
test("rejects references outside the repository including symlinks", () =>
  fixture((root) => {
    put(root, "docs/features/accounts.md", "# Accounts");
    symlinkSync(tmpdir(), path.join(root, "external"));
    put(
      root,
      "docs/features/accounts.paths.yaml",
      "source_paths: [../other, external]\nevidence_paths: []\n",
    );
    assert.equal(validate(root).errors.length, 2);
  }));
test("reports no manifests without claiming any coverage", () =>
  fixture((root) => {
    assert.deepEqual(validate(root), { count: 0, errors: [] });
  }));

test("CLI reports errors for invalid input", () =>
  fixture((root) => {
    put(
      root,
      "docs/features/accounts.paths.yaml",
      "source_paths: [missing]\nevidence_paths: []\n",
    );
    const cli = fileURLToPath(
      new URL("./validate-manifests.mjs", import.meta.url),
    );
    const result = spawnSync(process.execPath, [cli, root], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /Checked 1 manifest/);
    assert.match(result.stderr, /path does not exist/);
  }));
