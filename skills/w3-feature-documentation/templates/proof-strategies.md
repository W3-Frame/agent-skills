# Proof strategy registry

<!-- Template: use the existing canonical project registry if present; otherwise the default location is docs/testing/proof-strategies.md. Replace the fictional application and types below with approved project data. Preserve existing obligations and inspect known consumers before changing or retiring definitions. -->

## [APPLICATION]

| Test type     | Meaning                                                                  |
| :------------ | :----------------------------------------------------------------------- |
| `UNIT`        | [Define the proof boundary for a focused unit in this application.]      |
| `INTEGRATION` | [Define the real collaboration or hand-off this application can verify.] |
| `E2E`         | [Define the end-to-end boundary for this application, if applicable.]    |

<!-- Repeat a section per application with its allowed types and meanings. Use project-approved uppercase single-token names; do not infer an application's tests, applicable types or passing results from this fictional example. -->

## Composing a strategy

[Specify one stable project-wide test-type order, how the project defines and distinguishes types, and how it attributes each type to an application (for example, the entry point of an E2E journey). Construct `PS-<APP>-<TYPE>[-<TYPE>...]` with one application and one or more of its allowed types. Each selected type is required; all strategies assigned to one criterion are also required. A separate registry row for every combination is unnecessary.]

[A test's type follows its examined behavior and boundary; a title does not need a type prefix.]
