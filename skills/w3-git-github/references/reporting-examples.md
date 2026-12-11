# Decision-oriented delivery reports

These fictional examples illustrate structure, not project-specific approval or acceptance rules. Replace the links and evidence with actual accessible artifacts; adapt the language and level of detail to the requester.

## Proposal requiring approval

The proposed settings page groups notification controls by channel. Review the interactive preview at [the preview](https://example.com/preview), then choose whether to approve the proposed layout or request changes before implementation.

Issue impact: [example/app#10](https://example.com/issues/10) is the originating issue; its proposed scope is the grouped controls. Its parent and open siblings were inspected and have no identified impact. The preview is design evidence, not implementation or acceptance.

## Authorized implementation

The settings page now groups notification controls by channel. The change is available in [the draft PR](https://example.com/pull/11); the recorded checks passed, and human acceptance is still pending. No further authorization is needed for the work already requested; review and acceptance follow the project's process.

Issue impact: [example/app#10](https://example.com/issues/10) is the originating issue; implementation is in the PR and closure is pending. Its parent and open siblings were inspected and have no identified impact. No issue fields were changed.

## Multiple affected issues

The proposed release sequence resolves a shared dependency before the reporting feature can ship. Choose whether to adopt the sequence after reviewing [the plan](https://example.com/plan); no issue changes have been applied.

Issue impact: the originating issue, its parent and relevant open siblings were inspected. Assessment is incomplete because the external dependency's owner has not confirmed the delivery date.

- [example/app#20](https://example.com/issues/20), origin: the proposed sequence changes the implementation order; pending the requester's decision. Evidence: the plan.
- [example/app#21](https://example.com/issues/21), sibling: the shared dependency may block its release; a blocker update is proposed, pending confirmation. Evidence: its issue and the plan; delivery date unverified.
- [example/app#22](https://example.com/issues/22), parent: completion may move later; no change applied while the dependency date remains unknown. Evidence: the two child issues.

## Visual access unavailable

The interface implementation is in [the draft PR](https://example.com/pull/31), but no accessible preview is available here. Visual acceptance remains pending: open the application in an available test environment and inspect the settings page before recording acceptance. The PR and checks alone do not establish the visual result.

Issue impact: [example/app#30](https://example.com/issues/30) is the originating issue; its visual acceptance criterion remains pending. Parent and sibling relationships could not be accessed, so impact beyond the origin is unverified.
