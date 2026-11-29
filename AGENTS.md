# Working rules for AI assistants

- The project's structure and decisions live in `docs/`, one md per node, following `docs/format/README.md`.
- Every rule for working on the docs (reading, routing, breakdown, requirements, drafts, ideas, updating the docs) is in `docs/global-rules.md`: read it before any change and follow both its "CVP rules" and its "Project rules" sections.
- The rules below are the owner's personal way of working; they add to the global rules.
- Agree before coding (this repository's owner only): before implementing anything the owner asks for, restate it and its impact on other nodes and on the code, question it if it may cause rework or inconsistencies, and wait for his explicit go-ahead.
- Git is not the owner's job. When he says a change is validated, the thread merges its own PR and updates his local clone (pull); never ask him to commit, merge or pull. A change in case (a) of the "Merging" rule in `docs/global-rules.md` is merged without waiting for him; the thread still updates his local clone.
- The owner does not review code. Report what he needs to decide and validate, not how the code is written.
