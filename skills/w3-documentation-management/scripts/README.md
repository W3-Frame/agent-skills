# Manifest validation

The optional validator needs Node.js and npm. It checks only manifests already present under `docs/features`; it does not create manifests, infer coverage, run tests, or establish acceptance. Install the dependencies in the copied skill directory and pass the project root:

```sh
npm ci --prefix path/to/w3-documentation-management/scripts
node path/to/w3-documentation-management/scripts/validate-manifests.mjs .
```

Use these commands in a project's existing CI if desired. A nonzero exit reports invalid YAML or schema, missing module documents, missing referenced paths, or paths outside the project. Zero manifests is reported explicitly and is not a coverage claim. Paths must be repository-root-relative; lists may be empty, meaning no paths are recorded. The manifest contract and both module layouts are in the [standard](../references/standard.md). Run the validator's own tests with `npm test --prefix path/to/w3-documentation-management/scripts`.
