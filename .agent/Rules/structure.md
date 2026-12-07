---
trigger: model_decision
description: Read before creating any new file,folder or route, or when deciding where a module belongs.
---

STRUCTURE.md

Job: where code and rules files go in a project.

Route handlers stay thin. A handler calls a function in the server code and returns the result. It holds no query and no business rule. Reason: rules that guard data only hold if all logic sits in one place.
Server code lives under src/server/, one folder per concern. Before creating a new folder under it, state its name and what it holds in the response, then wait for approval. Reason: an unreviewed folder is where a rule can be skipped.
When you create, move, or rename a file named in the AGENTS.md folder map, update the map in the same change. Reason: a wrong map sends the next session to files that do not exist.
Each rules file exists in one folder only (`.agent/Rules/`). Never keep a second copy. Reason: copies drift apart, and the agent cannot tell which one is current.

Note: Antigravity reads rules from `.agent/Rules/` and skills from `.agent/Skills/`, and `AGENTS.md` names both paths.