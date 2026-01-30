# Infopanel

Infopanel is a WordPress plugin that adds a Gutenberg block to display an information panel inside post or page content.

The block supports:
- Title (inline editable)
- Body content (InnerBlocks)
- Variant (info, note, success, warning, error)
- Variant controls via toolbar and inspector

## Description note
This block is built with React using the WordPress block editor APIs and the `@wordpress/scripts` tooling, following WordPress Gutenberg block standards.

## How it works
- Block source lives in `src/infopanel/`.
- Build output is generated into `build/`.
- The plugin registers blocks from `build/blocks-manifest.php` in `infopanel.php`.

## Project structure
- `infopanel.php`: plugin bootstrap, registers blocks from the build.
- `src/infopanel/block.json`: block metadata and attributes.
- `src/infopanel/edit.js`: editor UI and controls.
- `src/infopanel/save.js`: front-end markup saved to post content.
- `src/infopanel/style.scss`: shared styles (front + editor).
- `src/infopanel/editor.scss`: editor-only styles.

## Development commands
All commands are run from the plugin directory:

```bash
cd /wp-content/plugins/infopanel
```

- `npm run build`
  - Creates the production build in `build/` using `@wordpress/scripts`.
  - Generates `blocks-manifest.php` for block registration.

- `npm run start`
  - Starts a development build with file watching.
  - Rebuilds assets as you edit files.

- `npm run lint:js`
  - Runs JavaScript linting.

- `npm run lint:css`
  - Runs style linting for CSS/SCSS.

- `npm run format`
  - Formats source files based on WordPress coding standards.

- `npm run plugin-zip`
  - Creates a distributable plugin zip file.

## Usage (WordPress admin)
1. Activate the plugin in the WordPress Plugins screen.
2. In the block editor, insert the block named "Info Panel".
3. Set the title and add body content.
4. Use the toolbar or inspector to switch the variant.

## Notes
- Styles are applied on both the editor and the front end.
- Variants map to CSS classes: `infopanel--info`, `infopanel--note`, etc.

## Screenshots
### WP Editor
![Info Panel - Information](assets/infopanel-wpeditor.png)

### WP Frontend
![Info Panel - Warning](assets/infopanel-frontend.png)
