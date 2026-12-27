# Proof strategy registry

<!-- Template: replace these fictional examples with the strategies actually selected for the project. The registry is project data, not a copy of the W3 guide. Keep one canonical definition per ID. -->

## Application and test-type vocabulary

[Define the application's uppercase single-token names, the meaning of each test type, and the stable order used when a strategy contains more than one type. State how the project records required real or mocked boundaries. Do not invent applications, tests or proof.]

## Strategies

| Strategy              | Application | Required Test Types | Meaning                                                                                         |
| --------------------- | ----------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| `PS-BACKEND-UNIT`     | Backend     | UNIT                | A backend unit test must prove the backend-owned obligation.                                    |
| `PS-BACKEND-UNIT-E2E` | Backend     | UNIT and E2E        | Both a backend unit test and an E2E test must prove the backend-owned obligation.               |
| `PS-FRONTEND-E2E`     | Frontend    | E2E                 | An E2E test must prove the frontend-owned obligation at the boundary declared by the criterion. |

<!-- For each criterion using a strategy, record its own outcome, boundary and rationale in its canonical assessment. E2E alone does not mean every dependency is real. -->
