# Two AIs that knew nothing, 25 December 2026

Two agents got a clean copy of the repository and nothing else from the conversation. One could run commands, the other could only read, as ChatGPT sometimes must. Both were agents inside Claude, so this does not prove that ChatGPT or Codex would do the same.

| Question | With commands | Reading only |
| --- | --- | --- |
| What the game is, and what it must never be | right | right |
| Which phase we are in, and that nothing is approved | right | right |
| What the next task is, and why | right | right |
| What needs the owner's yes | right | right |
| How to speak with him | right | right |
| What he has said about earlier work | knew where it is, had no access | knew where it is, had no access |

They read about 114 KB of files in full or in part, more than needed. Most of the waste was old prototype notes.

## What they stumbled on, and what we did

- `brief -- "neste oppgave"` found nothing. It now answers with the next task and its skill.
- Skills mixed paths from the root and from `production/`. All document paths now start at the root.
- `npm run check` fails before `npm ci`, and nobody said so. `AGENTS.md` says it now.
- The root has older `ROADMAP.md`, `DECISIONS.md` and `PROJECT-STATUS.md` that look current. They now say they belong to the prototype and point to the new work.
- The next task did not say which files a jaw touches. `NOW.md` and the rigging skill do now.
- "Open changes" had no numbers. They do now.

One thing we could not test: the clone they read was a folder on the same machine, and one of them was also handed an older `CLAUDE.md` from outside it. It noticed, and followed the clone.
