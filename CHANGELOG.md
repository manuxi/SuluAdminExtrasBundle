# Changelog

All notable changes to this bundle. Versions follow [Semantic Versioning](https://semver.org/).

## [1.9.0] - 2026-12-06

Collects the features and fixes of 1.8.1 to 1.8.7 as a minor release. No code changes compared to 1.8.7.

### Changed
- Changelog added, package description and keywords updated, branch alias `1.9.x-dev`.
- README: the badge of the test workflow is labelled "JS tests".

## [1.8.7] - 2026-11-14

### Added
- Block Preview: collapsed blocks show contacts, organisations, forms, links, selections and nested blocks, each line labelled with its field; a missing title reads "Untitled".
- Line Break: field type `line_break` that starts a new row in the admin form, with optional `visibleCondition`.
- Collapsible Sections: a closed section shows a blue eye when it holds entries, a light grey one when empty.

### Fixed
- Publish State and Ghost Locale: Sulu's indicator is hidden only in rows that use the bundle's transformer.
- Publish State: `enable_offset` no longer throws a `ReferenceError`.
- Collapsible Sections: the eye of a first-level section sits below the gear of the form toolbar.
- Block Preview: thumbnails always last.

### Docs
- Block preview docs rewritten with screenshots; all English docs renamed to `*.en.md`.

## [1.8.6] - 2026-09-29

### Added
- Media Picker: field type `media_picker` with a large preview, pick or upload in one overlay.
- Icon Selection: real preview and picker overlay for Sulu core's `single_icon_selection`, Twig function `sulu_icon()`, property resolver.

### Fixed
- Collapsible Sections: eye centred via the divider's own alignment.
- Media Picker styled like Sulu core's `single_media_upload`.

## [1.8.5] - 2026-09-27

### Changed
- Branch alias for `dev-main`.

## [1.8.4] - 2026-09-27

### Fixed
- Collapsible Sections without console errors.

## [1.8.3] - 2026-09-27

### Fixed
- Collapsible Sections only match real form sections.

## [1.8.2] - 2026-09-27

### Fixed
- Eye icon background inside blocks is white instead of grey.
- Collapsible Sections and the form grid layout.

### Docs
- Import of the backend routes for Public Holidays.

## [1.8.1] - 2026-03-11

### Fixed
- Star Rating reads `max_value` from the form XML and the bundle configuration again.

### Docs
- German README, badges, docs updates; the test workflow runs `npm install`.

## [1.8.0] - 2026-02-27

First release for Sulu 3.0.
