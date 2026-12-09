# Audit Change Viewer for Angular

`ngx-audit-change-viewer` is a standalone Angular component that compares a previous record with a current record and presents the field-level changes. The library works locally in the consuming app; it does not send audit data to a service.

## Library

- Package: `ngx-audit-change-viewer`
- Component: `<acv-audit-viewer>`
- Current compatibility target: Angular 22.3.x
- Package documentation and installation: [library README](projects/ngx-audit-change-viewer/README.md)

The viewer supports nested objects, index- or identity-based array comparison, change filtering, field labels, configurable display and themes, masking, and CSV/JSON export.

## Live demo

[Open and edit the published-package demo in StackBlitz](https://stackblitz.com/edit/stackblitz-starters-bqjc44cx?file=package.json). Fork the project to make your own copy, then edit its Angular app data and configuration to try the component. The demo installs `ngx-audit-change-viewer` from npm and requires a compatible Angular 22.3.x environment.

## Demo application

Use Node.js 22.22.3 or later in the Node 22 line, then install dependencies and start the demo:

```bash
npm install
npm start
```

## Test and build

```bash
npm test -- --watch=false
npm run build:library
npm run build:demo
```

`npm start` automatically builds the library before starting the demo. `npm run build` builds both projects in dependency order.

## Publish

Follow the [package publishing guide](projects/ngx-audit-change-viewer/README.md#publish-to-npm). The Angular library must be built first; publish the contents of `dist/ngx-audit-change-viewer`, not the workspace root.

## License

MIT. See [library license](projects/ngx-audit-change-viewer/LICENSE).