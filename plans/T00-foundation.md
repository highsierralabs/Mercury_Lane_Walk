---
id: T00-foundation
title: Build tools and shared interfaces
status: done
depends_on: []
owns: [package.json, package-lock.json, tsconfig.json, scripts/**, src/contracts/**, fixtures/**, tests/foundation/**]
reads: [architecture.md, AGENTS.md]
updated: 2026-12-16
---

# T00 · Build tools and shared interfaces

## 1. Purpose

Make each feature independently testable and the portable build repeatable.

## 2. Context and orientation

Read the design and AGENTS.md. The tested transfer is little-endian geometry plus gzip embedded in a classic script. Keep source paths out of emitted files. The app uses the source coordinate convention throughout.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T00/`. Shared interfaces freeze at acceptance. Follow the non-goals in §1.

## 4. Interfaces

Define packet and asset declarations, player pose and event contracts and the module factories in src/contracts. Include a tiny generated scene and safe inert fixture inputs.

## 5. Plan of work

**M1.** Exercise compilation and self-contained packaging on the fixture without the market. Verify isolated checks ignore incomplete sibling features.

**M2.** Freeze interfaces and publish the fixture and gate. Require the real integration as soon as its entry exists. Record planned output faults and deadlines before test work.

## 6. Validation and acceptance

Run `npm run task -- T00` and require exit 0. Run the AGENTS commands, verify an isolated failing fixture is rejected, and inspect the successful fixture in GPU Chromium. Keep the production verification explicitly pending until a release exists. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Regenerate disposable fixture output from pinned sources. Preserve the ownership checker and lockfile. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation. Stack and plan checker pinned at 020662b.
- [x] 2026-12-16 · Reconciled task ownership and the approved GitHub Pages rider. A relative, inline build supports both delivery paths.
- [x] 2026-12-16 · M1 and M2. Type checking, packet decoding, negative control, task and offline fixture all exercised. Gate took 2.8 s.

- [x] 15:30 UTC · Prepared the build template for inline source notices and a loading state before the packet streams. T00 fixture still green. Check the populated release in T06. No interface changes.

- [x] 2026-12-16 · Discovery items 5 and 6. Use one source for the build and mixer fixture's MP3-first file selection. The release link checker explicitly covers local paths. Confirmed that it never promises a review of prose. Read instructions and attribution manually at release.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Keep the small isolated fixture so unfinished modules do not invalidate unrelated checks.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

The fixture showed a perspective cube on black. Scratch test with truncation removed failed as intended. Release check rejected the absent package. Files and exports are frozen per src/contracts/README.md. Production acceptance remains with T06 and T08. Reserve up to 20 minutes for the first production test and fault pass, subject to the half-time budget. Target scene display, movement, gesture cancellation, sound, inspection, pause and package paths.
