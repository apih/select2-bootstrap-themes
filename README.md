# Select2 - Bootstrap themes

[![npm](https://img.shields.io/npm/v/select2-bootstrap-themes?style=flat-square)](https://www.npmjs.com/package/select2-bootstrap-themes)
[![License](https://img.shields.io/npm/l/select2-bootstrap-themes?style=flat-square)](LICENSE.md)

Bootstrap themes for [Select2](https://select2.org), one per major Bootstrap version (currently 4 and 5). They are tailored for the default Bootstrap look. For a customised Bootstrap theme, override the CSS variables below.

## Requirements

- Select2 4.0.13 or 4.1+ (tested up to 4.2.0)
- Bootstrap 4 or Bootstrap 5

The 4.1+ markup (button controls and the textarea search box) is styled to look the same as 4.0.13. That part uses `:has()` and the `lh` unit, so it needs Chrome 109+, Edge 109+, Firefox 121+ or Safari 16.4+.

## Installation

### npm

```bash
npm install select2-bootstrap-themes
```

```js
import 'select2-bootstrap-themes/bootstrap5.css';
// or 'select2-bootstrap-themes/bootstrap4.css'
```

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/select2-bootstrap-themes@1/dist/bootstrap5.min.css">
```

Then set the `theme` option to match the file when initialising Select2:

```js
$('#element').select2({
    theme: 'bootstrap5', // or 'bootstrap4'
});
```

## Files

| File | Theme option |
|---|---|
| `dist/bootstrap4.css`, `dist/bootstrap4.min.css` | `bootstrap4` |
| `dist/bootstrap5.css`, `dist/bootstrap5.min.css` | `bootstrap5` |

The sources in `src/` use native CSS nesting; the files in `dist/` are flattened for older browsers.

## Customisation

The Bootstrap 4 theme reads Bootstrap's CSS variables with fallbacks, and can be tuned with these, set on `.select2-container--bootstrap4` or higher:

`--input-color`, `--border-color`, `--border-radius`, `--focus-border-color`, `--focus-box-shadow`, `--focus-box-shadow-valid`, `--focus-box-shadow-invalid`, `--select-indicator`, `--form-feedback-icon-valid`, `--form-feedback-icon-invalid`

The Bootstrap 5 theme uses Bootstrap 5's own `--bs-*` variables, plus `--bs-focus-border-color`, `--bs-focus-box-shadow`, `--bs-focus-box-shadow-valid` and `--bs-focus-box-shadow-invalid`.

## Development

```bash
npm install
npm run build    # src/*.css -> dist/*.css and dist/*.min.css
npm run watch    # rebuild on change
npm run format   # prettier on src
```

The build uses [Rspack](https://rspack.rs) with Lightning CSS. Browser targets for flattening and minifying are the `browserslist` field in `package.json`. `npm publish` runs the build first.

## License

The MIT License (MIT). Please see [License File](LICENSE.md) for more information.
