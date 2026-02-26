# Premium Templates

This directory contains premium templates that are gated behind authentication and subscription plans.

## Structure

```
premium/
└── templates/
    ├── finance-dashboard/
    │   ├── manifest.json
    │   └── (template files)
    ├── saas-product-hero/
    │   ├── manifest.json
    │   └── (template files)
    └── data-visualization/
        ├── manifest.json
        └── (template files)
```

## Manifest Format

Each template has a `manifest.json` file with metadata:

```json
{
  "name": "template-name",
  "displayName": "Display Name",
  "version": "1.0.0",
  "description": "Template description",
  "category": "category",
  "tags": ["tag1", "tag2"],
  "preview": "https://...",
  "thumbnail": "https://...",
  "requiredPlan": "starter|pro|enterprise",
  "files": ["list", "of", "files"]
}
```

## Access Control

Templates are downloaded via the web app API (`/api/templates/download`) which:
1. Verifies authentication token
2. Checks subscription plan
3. Logs download for analytics
4. Returns template files

## Plans

- **Starter** ($19/mo): Access to 3 premium templates
- **Pro** ($49/mo): Access to 10+ premium templates
- **Enterprise** ($199/mo): Access to all templates + custom templates

## Adding New Templates

1. Create directory: `premium/templates/your-template/`
2. Add `manifest.json` with metadata
3. Add template files (components, screens, etc.)
4. Update API to include new template
5. Update web app gallery

## Security

- Templates are NOT committed to the public repo
- Only metadata (manifests) are in git
- Actual template files are stored securely and served via authenticated API
- Never expose template source code in public packages
