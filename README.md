# SuluAdminExtrasBundle

![JS tests](https://github.com/manuxi/SuluAdminExtrasBundle/actions/workflows/js-tests.yml/badge.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/manuxi/SuluAdminExtrasBundle/blob/main/LICENSE)
![GitHub Tag](https://img.shields.io/github/v/tag/manuxi/SuluAdminExtrasBundle)
![Github Release](https://img.shields.io/github/v/release/manuxi/SuluAdminExtrasBundle?color=116ea3)
![Supports Sulu 3.0 or later](https://img.shields.io/badge/%20Sulu->=3.0-0088cc?color=00b2df)

What changed in each version: [CHANGELOG.md](CHANGELOG.md).

A bundle for **Sulu CMS** that adds useful tools like **Content Types** (Form Fields) and **List Transformers** (Visualizations) to the Admin UI.

This bundle combines and modernizes functionality from the former `SuluContentTypesBundle` and `SuluTweaksBundle` for Sulu 3.0.

**English** | [🇩🇪 Deutsch](README.de.md)

---

## 📚 Features & Documentation

Detailed documentation for each feature can be found in the `docs/` folder:

### Property Types
*   **[Color Select](docs/color_select.en.md)** - Color selection with visual preview (List: [Type Color](docs/type_color.en.md), see below)
*   **[Number With Default](docs/number_with_default.en.md)** - Number with support for `default_value`
*   **[Slider Range](docs/slider_range.en.md)** - Slider input
*   **[Star Rating](docs/star_rating.en.md)** - Star rating selection
*   **[DateTime Start / End](docs/datetime_start_end.en.md)** - Linked date-time pickers with auto end-time, business hours validation and next-slot finder
*   **[DateTime With Default](docs/datetime_with_default.en.md)** - Date-time picker with `default_value` support
*   **[Business Hours](docs/business_hours.en.md)** - Weekly schedule with time slots, breaks and copy function
*   **[Public Holidays](docs/public_holidays.en.md)** - Holiday manager with Nager.Date API integration
*   **[Holiday Dates](docs/holiday_dates.en.md)** - Company holidays and closing times
*   **[Single Contact Autocomplete](docs/single_contact_autocomplete.en.md)** - Single-Contact-Select with autocomplete
*   **[Media Picker](docs/media_picker.en.md)** - Large image preview, click to pick from the media library or upload, fixes the missing preview of `single_media_upload`
*   **[Icon Selection](docs/icon_selection.en.md)** - real preview + picker overlay for Sulu core's own `single_icon_selection` field, Twig function `sulu_icon()`, property resolver
*   **[Line Break](docs/line_break.en.md)** - starts a new row in the admin form, can be tied to a `visibleCondition`
*   **[Block Preview](docs/block_preview.en.md)** - collapsed blocks show contacts, organisations, forms, links, selections and nested lists instead of looking empty

### List Transformers
*   **[Percent Bar](docs/percent_bar.en.md)** - Percentage bar with many options
*   **[Publish State](docs/publish_state.en.md)** - Display publication status in a separate column (hidden by default)
*   **[Ghost Locale](docs/ghost_locale.en.md)** - Language status in a separate column (hidden by default)
*   **[Type Color](docs/type_color.en.md)** - Color display (Form: [Color Select](docs/color_select.en.md), see above)
*   **[Star Rating](docs/star_rating.en.md)** - Star rating
*   **[Color Dot](docs/color_dot.en.md)** - Colored circle from hex value
*   **[Status Switcher](docs/status_switcher.en.md)** - Interactive inline status switcher with dropdown with options changing the entity status

### Other
*   **[Collapsible Sections](docs/collapsible_sections.en.md)** - Auto-collapsible XML sections in the Admin UI (hacky)
*   **[AddNewToolbarAction](docs/add_new_toolbar_action.en.md)** - "New"-Button in Action-Toolbar of an element

---

## 🚀 Installation

**Requirement:** Sulu CMS 3.0+

### 1. Install via Composer
```bash
composer require manuxi/sulu-admin-extras-bundle
```

### 2. Register Bundle
Add to `config/bundles.php`:
```php
return [
    Manuxi\SuluAdminExtrasBundle\SuluAdminExtrasBundle::class => ['all' => true],
];
```

### 3. Import backend routes
The interactive `public_holidays` field uses server-side proxy endpoints. Import the bundle routes in `config/routes_admin.yaml`:

```yaml
SuluAdminExtrasBundle:
    resource: '@SuluAdminExtrasBundle/Resources/config/routes.yaml'
```

This registers `/admin/api/public-holidays/countries`, `/subdivisions/{countryCode}`, and `/fetch`. Without this import the JavaScript field loads but its API requests return 404.

### 4. Admin Assets Setup
To load the JavaScript components in the Sulu Admin, you must adjust your project's asset configuration.

**A) Update `assets/admin/package.json`**
Open the file `assets/admin/package.json` in your project root. Add or update the dependency to point to the bundle's resources:

```json
{
  "dependencies": {
    "sulu-admin-extras-bundle": "file:../../vendor/manuxi/sulu-admin-extras-bundle/src/Resources"
  }
}
```

**B) Update `assets/admin/app.js`**
Open `assets/admin/app.js` (or `index.js`) and import the bundle:

```javascript
import 'sulu-admin-extras-bundle';
```

**C) Install & Build**
Run the following commands to compile the admin assets:
```bash
cd assets/admin
npm install
npm run build
```

### Compatibility with other Sulu admin bundles

Only one JavaScript bundle should register a given Sulu field key. In particular, do **not** import the JavaScript of `sulu-testimonials-bundle` in the same project when this bundle is enabled: both bundles register `star_rating` and the Sulu Admin will stop after login with:

```text
Error: The key "star_rating" has already been used for another field
```

Keep `sulu-admin-extras-bundle` as the sole JavaScript provider for the shared star-rating fields. The TestimonialsBundle can still be installed and used for its server-side routes, controllers, templates, and entities.

---

## ⚙️ Configuration
The bundle loads its defaults itself (`src/Resources/config/default.yaml`, palettes included). To change something, create `config/packages/sulu_admin_extras.yaml` with only the keys you want to override, for example:
```yaml
sulu_admin_extras:
    publish_state_indicator:
        enable_offset: true
```

See [docs](docs/) for detailed configuration options.

## 🧩 JavaScript API

Besides the transformers and field types (see `export` in `src/Resources/js/index.js`), the bundle provides a drawer that slides in from the right. It is available as `window.suluAdminExtras.Drawer`, `.drawerStore` and `.drawerRegistry`, or as imports from `sulu-admin-extras-bundle`:

```javascript
import {drawerRegistry, drawerStore} from 'sulu-admin-extras-bundle';

// a React component that gets the props and onClose
drawerRegistry.add('my_details', MyDetails);

// open and close
drawerStore.openDrawer('my_details', {id: 42});
drawerStore.closeDrawer();
```

The drawer itself (`<Drawer />`) is not mounted by the bundle; render it once in the view that uses it.
