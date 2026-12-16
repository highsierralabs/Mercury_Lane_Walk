---
owns: [architecture.md, AGENTS.md, CLAUDE.md, docs/GOVERNANCE.md, docs/RUN_LOG.md, .gitattributes, .gitignore, .githooks/**]
---

# Walkthrough plans

| Plan | Delivers | Needs |
|---|---|---|
| [T00](T00-foundation.md) | Build tools and shared interfaces | — |
| [T01](T01-conversion.md) | Market geometry and motion | T00 |
| [T02](T02-render.md) | Street lighting and rendering | T00 |
| [T03](T03-movement.md) | Walk, look and collide | T00 |
| [T04](T04-sound.md) | Five-source market sound | T00 |
| [T05](T05-inspection.md) | Merchandise close-ups | T00 |
| [T06](T06-integration.md) | Arrival and live walkthrough | T01, T02, T03, T04, T05 |
| [T07](T07-polish.md) | Exclusive visual and interaction polish | T06 |
| [T08](T08-release.md) | Portable app and showcase | T07 |

T00 alone → T01–T05 in bounded parallel work → T06 → independent playtest → T07 alone → review and any confirmed repairs → T08.

Read the [design](../architecture.md), [working guide](../AGENTS.md), contracts and your plan. Run the isolated task command, inspect the result, record limitations and report. Only the orchestrator manages the shared gate, run files and Git writes.
