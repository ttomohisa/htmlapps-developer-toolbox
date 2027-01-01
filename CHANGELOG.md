# Changelog

## Unreleased

- Localize tool controls, results and validation errors in Japanese and English. Show a JSON error location when the browser provides it.
- Keep the mobile Tools label on one line and make the current tool’s star available on phones. Each star names the tool and the action.
- Suggest UNIX Timestamp before JSON for 10- and 13-digit numbers. Recognize text Data URIs and prevent Firefox from restoring Smart Input on reload.
- Include the readable or self-extract variant in copied version information and the manual fallback.

## 1.1.6 - 2026-12-26

- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Copy public build details and offer manual copying when clipboard access is denied.
- Separate tool selection from favorites and restore keyboard focus after updating a favorite.

## 1.1.5 - 2026-10-27

- Hide the informational footer in the existing mobile tool-picker layout and move build details to the end of Help, preserving keyboard disclosure and native close routes.
- Keep the header version badge visible at narrow widths by truncating only the app title.
- Remove redundant language-switching instructions from Japanese and English Help while retaining Smart Input guidance.

## 1.1.4 - 2026-10-11

- Lock page background scrolling while native dialogs are open, preserving existing dialog layouts and conversion behavior.
- Document the temporary scroll lock in Japanese and English Help and add source/generated regression checks.

## 1.1.3 - 2026-10-09

- Replace the header icon and favicon with the supplied rounded green SVG artwork, preserving the existing responsive icon dimensions.
- Regenerate the standalone downloads and add exact icon-parity checks across source, readable, root-download, and self-extract artifacts.

## 1.1.2 - 2026-10-09

- Add a representative English application screenshot for the app catalog and English README.

## 1.1.1 - 2026-10-07

- Reject malformed Hex input and non-string JSON unescape values instead of silently changing their data.
- Clear stale conversion output/actions on edits and errors, cancel pending live conversions before explicit actions, and preserve literal em-dash and leading UTF-8 BOM payloads.
- Separate decoded Data URI payloads from MIME metadata and preserve MIME/encoding for round trips.
- Preserve URL component/full mode within the tab across navigation and language changes.
- Generate the tracked root download with the release build and verify byte parity; add source/release regression tests to repository checks.
- Add ranked quick-open: nonempty sidebar and palette searches highlight the best unique match for immediate Enter; arrows select alternatives. Keep Favorites/categories when search is empty.
- Ignore IME composition keys before tool navigation, selection, or Escape handling, including the legacy key-code 229 path and the global palette shortcut. Prevent the native Escape default when clearing the palette query.
- Add navigation, transfer, draft/history/language, and storage regression coverage to source and generated-release checks.
- Standardize EN / JA language targets, localized accessible names/tooltips, and the bilingual fully-local-processing badge.
- Clear stale CSV conversion results on edits or failures and disable Copy, Send, and Swap until a valid result exists.
- Correct canonical repository/demo links while preserving the legacy storage slug and saved favorites.

## 1.1.0 - 2026-08-20

- Rename the repository/slug to `httpapps-developer-toolbox` and migrate legacy language/favorite settings automatically.

- Added **Send to tool** so transform results can be passed directly into another utility without copy/paste.
- Added in-memory per-tool input state that lasts until the tab is closed or reloaded; tool input is still not persisted to localStorage.
- Added debounced live conversion for lightweight utilities including Base64, URL, HTML Entity, Unicode, Hex, Data URI, Escape, URL Parser, Number Base, ISO 8601, CIDR, Color, and px/rem.
- Unified result actions with Copy, Swap, and Send to tool controls where applicable.
- Upgraded `Ctrl/Cmd + K` into a keyboard command palette with Japanese/English aliases, relevance ranking, arrow-key navigation, Enter selection, and Escape handling.
- Added direct Send to tool actions for JWT Header, Payload, and Signature.

## 1.0.0 - 2026-08-20

- Created Developer Toolbox from `htmlapps-template`.
- Added 33 local-first developer utilities across Encode, Data, Text, Time, Security, Developer, and Web categories.
- Added Smart Input with local rule-based detection for JSON, JWT, URL, UNIX timestamp, readable Base64, and general text.
- Added searchable desktop navigation, smartphone tool picker, favorites, `Ctrl/Cmd + K`, and direct `#tool-id` links.
- Kept all utility input ephemeral; only language and favorite IDs persist locally.
- Kept the template's bilingual, light-only, single-HTML, no-runtime-network build contract.

### Changed
- Replaced the top-left cat mark with a developer-tools icon and synchronized the favicon.
- Improved tool-switch scrolling so the selected tool name remains visible below the sticky header.
- Added Japanese descriptions for every tool while keeping English descriptions for English mode.
- Renamed the app to Developer Toolbox.
- Removed the Recent tools section and recent-tool persistence.
- Favorites now stay in their original categories while also appearing in the Favorites section.
