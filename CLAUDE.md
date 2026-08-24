# Support Portal Prototype

Static front-end prototype of the Motadata ServiceOps app shell plus the
**Admin ▸ Support Channels ▸ Support Portal** customization experience.
No backend, no network calls — all data is hard-coded in `js/data.js`.

Entry route for the portal builder: `#/admin/support-portal`

## Run locally

Any static file server from this folder, e.g.:

```bash
npx --yes serve . -l 8787
# then open http://localhost:8787/#/admin/support-portal
```

## Deployment
Repo: https://github.com/zenichakalasiya/support-portal-prototype_Juli
Live URL: https://zenichakalasiya.github.io/support-portal-prototype_Juli/

Deployed by the GitHub Actions workflow in `.github/workflows/deploy.yml`,
which publishes this folder as-is on every push to `main`.
