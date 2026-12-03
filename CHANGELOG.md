# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-12-03

### Changed

- The interface uses the Caido design system, so colours, type and spacing match Caido and follow the active theme, including light mode.

### Fixed

- Every race failed on Caido 0.60 with "Caido rejected the pipeline request". Caido 0.60 renamed the pipeline API, and Race now uses the new one. Race 0.3.0 requires Caido 0.60 or newer.
- When Caido rejects a pipeline request, the error now includes the reason Caido gave.
- The script and request editors used light-theme syntax colours on dark themes. Syntax colours now follow the Caido theme.

## [0.2.1] - 2026-08-26

### Added
- Hints on every settings field explaining what it does.
- "No request selected" placeholder instead of two blank editors.
- Loading skeletons and animated progress while a burst is in flight.
- A status badge in the run detail view.
- A warning that Content-Length is not recalculated when you edit the request.

### Changed
- The "Seed request" tab is now "Base request", and the term is used consistently everywhere.
- The path column truncates instead of stretching the table.

### Fixed
- **Edited requests were sent with LF line endings instead of CRLF.** A body that relies on CRLF, multipart above all, lost a byte per line break while Content-Length stayed put, so the server waited for bytes that never came.
- A request whose line endings were not already CRLF rendered as one unreadable line in the editor.
- Turning the transform toggle off deleted your script with no way back.
- Escape closed the dialog and threw away an edited request and script.
- Tab was captured by the script editor, so keyboard focus could never leave it.
- Requests per burst, groups, delay and timeout had no upper limit, so a typo could fire millions of requests.
- A decimal in a number field failed silently with an unhelpful message.
- The run list showed `20/20` responses for a 20 x 3 run that was still running.
- Internal errors reached the UI verbatim, for example `Unknown run: race_9fJ2kQ`.
- The same run status was worded differently in the dialog and the history page.
- A long label pushed the buttons off the run detail header and stretched the run list.
- With many groups the group selector ran off the panel and could not be reached.
- "Open in history" landed on the run list instead of the run.
- "Clear all" gave no confirmation and did not mention that it stops a running race.
- A failed history read showed an empty table and no error.
- Racing a multi-selection silently used only the first request.

## [0.2.0] - 2026-08-25

### Added
- **Single Packet Attack strategy**: the whole burst in one TCP packet over HTTP/2. Disabled automatically when HTTP/2 is off in Caido.
- **Sent at column**, millisecond precision, so you can see how tightly the burst landed.
- **`input.group` in transforms**, so each burst of a multi-group run can differ.
- **Race collection indicator** in Replay.
- README now ships inside the plugin package.

### Fixed
- Races failed to start on Caido 0.58. Race sends the current pipeline strategy input, and still works on older Caido.
- Run status is accurate: `cancelled` when you stop, `failed` when nothing responded, never stuck on `running`.
- Rejected requests show `N/A` and the reason instead of a blank row.
- `fixContentLength` miscounted multi-line and non-ASCII bodies, which could stall a whole burst.
- Editing the seed request turned CRLF into LF and corrupted it.
- Stop cancels the pipeline task and removes its Replay session. Requests already in flight still reach the target.
- A duplicate "Race" collection was created on every run.
- Visible selected row, and darker request and response panes.
- History refreshes during a run, and resets when you switch project.

### Notes
- Run history from 0.1.0 migrates automatically.

## [0.1.0] - 2026-07-07

### Added

- Initial release

[0.3.0]: https://github.com/amrelsagaei/race/compare/0.2.1...0.3.0
[0.2.1]: https://github.com/amrelsagaei/race/compare/0.2.0...0.2.1
[0.2.0]: https://github.com/amrelsagaei/race/compare/0.1.0...0.2.0
[0.1.0]: https://github.com/amrelsagaei/race/releases/tag/0.1.0
