---
id: T08-release
title: Portable app and showcase
status: in-progress
depends_on: [T07]
owns: [.github/workflows/pages.yml, delivery/**, README.md, THIRD_PARTY.md, docs/BUILD.md, docs/screenshots/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T08 · Portable app and showcase

## 1. Purpose

Open the reviewed walk in one action and understand the controls, credits and known limits.

## 2. Context and orientation

Read the design and AGENTS.md. Read the skill showcase and build templates, the local release examples and the final gated product. Package only after the review and any required confirmation. No feature changes.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T08/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Use the signed-off output of the build and the release check in scripts. Credits include the original market, source recordings, Three.js and other shipped material.

## 5. Plan of work

**M1.** Place the reproducible standalone HTML in delivery. Write a showcase led by how to open it. Capture the final file’s lead, varied views, controls and a small moving excerpt.

**M2.** Record checks, known limits and exact reproduction instructions. Leave cost sections for the orchestrator. Verify links, sizes and decoded pictures. Defer any project license.

## 6. Validation and acceptance

Run `npm run task -- T08` and require exit 0. Run the gate and npm run verify:release on the candidate. Verify the public source origin and repository homepage link and original source status. Use the Pages workflow to publish only the finished app and notices on the operator’s github.io, then check the delivered bytes, entry, walking and touch controls. The orchestrator handles closeout, final checks, annotated tag and push. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Rebuild the package from the reviewed product. Reject stale or different bytes. Never retag or rewrite history. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] DC-01 · Operator authorized public source and a linked GitHub Pages release on the same repository.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 17:01 UTC · Product frozen after confirmation. Package 0a312d9's reviewed product. Use a ten-minute deadline per gate, five minutes for capture work and up to fifteen minutes per Pages deployment before diagnosing. No app edits.
- [x] 17:04 UTC · M1 package prepared with credits and a one-file Pages job. The T08 task ran in 29.9 s. A separate run of tests/app/release.mjs opening delivery/index.html directly passed the same desktop, touch, recovery, sound and disabled-graphics checks. Captured gallery and moving excerpt from the packaged file.
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

Git’s text check flagged whitespace in the bundled library shaders. Marked only the generated delivery file as binary in .gitattributes so checkout preserves its bytes. The staged blob and direct file hash already agreed before this change.

## 10. Decision log

2026-12-16 · Package only reviewed bytes so the showcase and verification describe the same walk.

2026-12-16 · The owner accepted workflow-based Pages deployment. The neighboring project uses checkout, upload-pages-artifact and deploy-pages. The GitHub API confirmed the current major refs on this date. Use the verified commit pins, limit deployment permissions to its job, require the public main branch and upload only the standalone app, which already embeds notices.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
