# ngx-audit-change-viewer

An Angular component for presenting field-level differences between two records. It supports nested objects, arrays, labels, status summaries, field search, masking, custom formatters, themes, and CSV/JSON export.

## Live demo

[Open and edit the published-package demo in StackBlitz](https://stackblitz.com/edit/stackblitz-starters-bqjc44cx?file=package.json). Fork the project to create your own editable copy. It installs this package from npm and requires a compatible Angular 22.3.x environment.

> **Compatibility:** This release is built and tested with Angular 22.3.0. Its peer dependency range currently targets Angular 22.3 or later within major version 22. Compatibility with other Angular major versions has not yet been verified.

## Install

```bash
npm install ngx-audit-change-viewer
```

Your application should use a compatible Angular version. This library does not make network requests; comparison and rendering happen in the consuming application.

## Quick start

Import the standalone component and provide the previous and current record values:

```ts
import { Component } from '@angular/core';
import { AuditConfig, AuditViewerComponent } from 'ngx-audit-change-viewer';

@Component({
  selector: 'app-audit-example',
  standalone: true,
  imports: [AuditViewerComponent],
  template: `
    <acv-audit-viewer
      [previousData]="before"
      [currentData]="after"
      [config]="auditConfig">
    </acv-audit-viewer>
  `
})
export class AuditExampleComponent {
  before: Record<string, unknown> = {
    name: 'Taylor',
    address: { city: 'Pune' },
    roles: ['Reader']
  };

  after: Record<string, unknown> = {
    name: 'Taylor Morgan',
    address: { city: 'Mumbai' },
    roles: ['Reader', 'Editor']
  };

  auditConfig: AuditConfig = {
    display: {
      title: 'Profile changes',
      layout: 'side-by-side'
    },
    filtering: { enabled: true },
    export: { enabled: true, formats: ['csv', 'json'] },
    fields: {
      labels: {
        name: 'Full name',
        'address.city': 'City'
      }
    }
  };
}
```

The component selector is `acv-audit-viewer`. The `previousData` and `currentData` inputs accept a record or `null`; `config` is optional.

## Features

- Detects added, removed, modified, and optionally unchanged fields
- Recursively compares nested objects
- Compares arrays by index or by a configured identity property
- Supports shallow/deep comparison, case-insensitive strings, and ignored paths
- Filters displayed changes by field text and status
- Masks known sensitive fields and supports custom maskers
- Custom field labels, order, inclusion/exclusion, and formatters
- Side-by-side or stacked layouts and configurable light/dark themes
- Optional CSV and JSON downloads of the currently filtered changes
- Keyboard-focus styles and screen-reader change announcements

## Configuration

`AuditConfig` is optional and every property has a default. Common options:

| Area | Options |
| --- | --- |
| `comparison` | `mode: 'deep' \| 'shallow'`, `ignoreCase`, `ignoreFields`, and `arrays` (`mode: 'index' \| 'identity'`, `identityField`) |
| `filtering` | `enabled`, `searchPlaceholder`, `showStatusFilters`, `defaultStatus` |
| `fields` | `include`, `exclude`, `labels`, `order` |
| `display` | `title`, `layout`, `showUnchanged`, `showAdded`, `showRemoved`, `showModified`, value headings, field count |
| `masking` | `enabled`, `useDefaultSensitiveFields`, `additionalFields`, `excludedFields`, mask strategy and custom maskers |
| `formatting` | Date format, locale, and maximum string length |
| `theme` | Light/dark mode, colors, typography, spacing, border radius |
| `export` | `enabled`, supported `formats`, and `fileName` |
| `accessibility` | Region label and live-announcement options |

For identity-based arrays, set both values, for example:

```ts
comparison: {
  arrays: { mode: 'identity', identityField: 'id' }
}
```

### Masking and privacy

Default masking recognizes common sensitive property names (such as email, phone, password, and token). Add application-specific fields using `masking.additionalFields`. Masking is a **presentation feature**, not a security boundary: source values remain in application memory. JSON export uses the formatted/masked values shown by the component; validate your own policies before exporting sensitive audit data.

## Compatibility and support

- Angular peer dependencies: `@angular/core` and `@angular/common` `^22.3.0`
- Standalone Angular component; no additional runtime dependencies are bundled
- SSR: render the viewer normally; browser download APIs are only used when an export action is invoked
- Report bugs or request features at [GitHub Issues](https://github.com/satya-auti/Audit-Change-Viewer/issues)

## Development

From the repository root:

```bash
npm install
npm test -- --watch=false
npm run build:library
npm run build:demo
```

## Publish to npm

1. Make sure the repository and release changes are committed, then run tests and build the library:

   ```bash
   npm test -- --watch=false
  npm run build:library
   ```

2. Review the built package in `dist/ngx-audit-change-viewer`, especially its generated `package.json`, README, and license file. The build output must have a real release version, not a watch-build version.

3. Check npm login and package-name availability:

   ```bash
   npm whoami
   npm view ngx-audit-change-viewer name
   ```

   A not-found response from `npm view` means there is no public package at that name at that moment; it does not reserve the name.

4. Preview the tarball contents:

   ```bash
   cd dist/ngx-audit-change-viewer
   npm pack --dry-run
   ```

5. Publish the release from the built package directory:

   ```bash
   npm publish
   ```

   npm may require account email verification and/or two-factor authentication. Do not put an npm token in source code or commit it to the repository.

6. Verify the release and test installation in a separate Angular application:

   ```bash
   npm view ngx-audit-change-viewer version
   npm install ngx-audit-change-viewer
   ```

For later releases, update the version in `projects/ngx-audit-change-viewer/package.json` according to semantic versioning, rebuild, inspect, and publish again. npm versions are immutable: publish a new version instead of trying to overwrite an existing one.

## License

MIT. See [LICENSE](./LICENSE).