# Repository governance

This repository follows the git governance baseline, version 1.1
(https://github.com/highsierralabs/Git_Governance/blob/main/BASELINE.md). Its thirteen
rules and its rules for parallel work apply as written. This page records the settings
it leaves open and anything this repository adds. A repository that runs parallel work
on task branches adds three rows: worktree location, task branch names, and whether
task branches are pushed.

| Setting | Value |
|---|---|
| Branch cycle | Direct commits on `main` |
| Who commits, and when | The operator requested a go-codex-go build. Only the orchestrator commits each finished unit through the first release tag `mercury-lane-walk-v1.0.0`, including during parallel work. After release, commit only on operator request. |
| Commit unit | One finished plan milestone, task or run record |
| Id scheme | Start the subject with a task or milestone (`T05: ` or `T05 M2: `) or `RUN: ` for the run files listed in `plans/README.md`. The hook checks the prefix. |
| Attribution | Off |
| Tag scheme | Annotated, immutable `mercury-lane-walk-design-<n>` and `mercury-lane-walk-vX.Y.Z` |
| Line endings | LF-normalized (`* text=auto eol=lf`) |
| Gate command | `npm run check` includes `node scripts/plans-check.mjs --unowned`. Until foundation, run only the ownership command. |
| Who pushes, and when | Only the orchestrator, to the verified origin after approval at gated milestones and release. The operator approved the finished app and credits on GitHub Pages. Any further publication requires a separate decision. |
| A push publishes | Treat as yes for scanning. DC-01 authorizes public source on GitHub and a link to its Pages site. |
| Gate-then-amend | Off |
| Parallel work | Shared tree. Every plan owns disjoint paths. The orchestrator holds RUN. |

## Hooks

The hooks live in `.githooks/` and are switched on once per clone:

    git config core.hooksPath .githooks

They validate only. They never stage, write or commit.

### Release scan

The generated HTML is stored byte for byte. In the first release the account-name rule matched a random sequence beginning at offset 19,304,337 in the Base64 text of the compressed geometry. The decoded bytes match the already tracked scene packet. The match is absent in both compressed and uncompressed binary data. The other five embedded assets also match their source digests.

The single anchored entry in `.githooks/safety-allow` applies only to that binary path. The local scanner additionally requires the account-name rule and Git blob `d8c0d60c645b3dc3d3023a7d8ebebf26f9ff5dd5`. A different bundle receives the full scan. Remove the entry and its restriction when replacing the bundle.

## Additions

Each change goes through the owning plan. The agreement in `architecture.md` changes only with operator approval.
