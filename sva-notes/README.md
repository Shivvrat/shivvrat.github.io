# Notes

`sva-notes/` is this repository's only notes folder: private working notes, kept out of Git through the
repository's local `info/exclude` file. Never create a separate `notes/` folder; when a skill names `notes/<path>`,
use `sva-notes/<path>`. Never `git add -f` these files.

## Reading order

1. `site-context.md` and `notes-index.md`: what this repository is and where each kind of note goes. Read at
   the start of every substantial session.
2. `tasks/todo.md`.
3. The notes the task needs.

## Rules

- Update only the notes a change affects; search before adding a note and extend the closest one.
- Record only facts you checked, with their source; mark anything unconfirmed as such.
- Never copy private notes into committed or shared files.
