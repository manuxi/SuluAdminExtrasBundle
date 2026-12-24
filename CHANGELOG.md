# Changelog

All notable changes to this bundle. Versions follow [Semantic Versioning](https://semver.org/).

## [1.10.1] - 2026-12-24

### Fixed
- Icon Selection: the icon tiles of the picker can be selected with Enter and Space (Space no longer scrolls), show a focus frame and tell screen readers whether they are selected.
- Icon Selection: a field whose stored icon cannot be loaded says "Icon not found" next to the warning triangle, with an explanation as tooltip and for screen readers. Without an `icon_set` parameter it shows no warning.

### Changed
- Icon Selection: `sulu_icon()` and the property resolver read an icon set once per request instead of searching it on every call.

### Documentation
- Icon Selection: the docs mentioned a `pool:` prefix that never existed; the prefix is the icon set name (`icon_set:name`). License note for Bootstrap Icons.

## [1.10.0] - 2026-12-12

### Fixed
- Publish State: `enabled`, `draft_color`, `published_color` and `not_published_color` take effect. `enabled: false` shows no dots, so Sulu's own indicator stays; the colors become CSS variables. The color defaults are now `null` (Sulu's green and yellow, as before).
- Media Picker: the button and the dialog say "Remove selection"; they used Sulu's texts for deleting the media, although only the selection of the field is removed.
- DateTime Start/End: `auto_update: initial` no longer overwrites an end that is already set (the end was read without the leading slash of the JSON pointer and always looked empty). The default values of `defaults_api_url` go to the fields named in `end_date_field` and the new `resource_field` instead of the fixed `end` and `resource`; `datetime_end` reads its own value instead of the field `end`.
- `ColorPaletteProvider::getColor()` returns the fallback for an unknown key instead of the first color of the palette.
- Number With Default: an empty field shows the default as translated placeholder ("Standard: 10" / "Default: 10") instead of filling it in; before, the placeholder was fixed German and never visible, and emptying the field put the default back at once. Decimal numbers are kept instead of cut to whole numbers.

### Changed
- Branch alias `1.10.x-dev`.

### Removed
- `Resources/config/services.xml`, which was never loaded.

### Documentation
- Corrected: Color Dot list XML, DateTime Start/End (default values, no "next free slot", parameters of the endpoints), Number With Default (not saved, `min`/`max`/`step`), Star Rating (`max_value` optional, `star_rating_select`, `show_value`), Percent Bar (`value_color`, `gradient_mode`, `value_position: none`), Slider Range (`display_mode`, `show_labels`), Publish State options.
- README: configuration needs no copy of `default.yaml`; JavaScript API of the drawer.
- `composer.json`: support links.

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
