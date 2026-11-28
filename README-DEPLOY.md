# GitHub Pages Deployment

This portfolio is a Vite + React + TypeScript single-page app. The GitHub Actions workflow builds it with `npm ci` and `npm run build`, then deploys the generated `dist/` folder to GitHub Pages.

Live URL for the selected repository: **https://ayoubnacer99.github.io/me/**

## What was configured

- `.github/workflows/deploy.yml`
  - Runs on every push to `main`.
  - Can also be started manually with `workflow_dispatch`.
  - Uses Node.js 20 with the npm cache.
  - Runs `npm ci`, then `npm run build`.
  - Uses the official GitHub Pages actions:
    - `actions/configure-pages@v5`
    - `actions/upload-pages-artifact@v3`
    - `actions/deploy-pages@v4`
  - Uses only `contents: read`, `pages: write`, and `id-token: write` permissions.
  - Does not use secrets.
- Vite `base` is set to `/me/` in `vite.config.ts`.
- React Router uses a matching basename in `src/App.tsx`.
- Built-in asset paths use `import.meta.env.BASE_URL` through `src/utils/basePath.ts`.
- `dist/404.html` is generated from `dist/index.html` so direct links like `/me/myworks` and `/me/play` work.
- `public/.nojekyll` prevents GitHub Pages from ignoring underscore-prefixed files.
- `scripts/copy-404.mjs` runs automatically after every build via `postbuild`.

## 1. Create or confirm the GitHub repository

The recommended repository is the existing portfolio repository:

- Owner: `AYOUBNACER99`
- Name: `me`
- Visibility: Public
- URL: `https://github.com/AYOUBNACER99/me`

If you need to create it from scratch:

1. Go to <https://github.com/new>.
2. Set **Repository name** to `me`.
3. Choose **Public**.
4. Do not initialize it with a README, `.gitignore`, or license if you are going to push this existing project.
5. Click **Create repository**.

The local remote has been updated to:

```bash
https://github.com/AYOUBNACER99/me.git
```

You can confirm it with:

```bash
git remote -v
```

If you ever need to set it again:

```bash
git remote set-url origin https://github.com/AYOUBNACER99/me.git
```

## 2. Enable GitHub Pages for Actions

1. Open the repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Save the change if prompted.

No Personal Access Token, API key, or other secret is required for this workflow.

## 3. Push the site

Make sure you are on `main`:

```bash
git branch -M main
```

Then run your normal update command:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

The push triggers the workflow automatically.

## 4. Watch the deployment

1. Open the repository on GitHub.
2. Go to the **Actions** tab.
3. Select **Deploy to GitHub Pages**.
4. Open the latest run.
5. Wait for both **Build** and **Deploy** jobs to finish.

A green check means the site was deployed. The deployment step also prints the live Pages URL.

You can also deploy manually:

1. Go to **Actions** → **Deploy to GitHub Pages**.
2. Click **Run workflow**.
3. Select `main`.
4. Click **Run workflow**.

## 5. How automatic deployment works

On every push to `main`, the workflow does this:

1. Checks out the repository.
2. Installs Node.js 20.
3. Runs `npm ci` to install exact locked dependency versions.
4. Runs `npm run build`:
   - `tsc -b` type-checks the project.
   - `vite build` creates the production files in `dist/`.
   - `postbuild` copies `dist/index.html` to `dist/404.html`.
5. Configures GitHub Pages.
6. Uploads `dist/` as the Pages artifact.
7. Deploys that artifact with `actions/deploy-pages@v4`.

Because the Vite base path and React Router basename both use `/me/`, the built site loads assets correctly from:

```text
https://ayoubnacer99.github.io/me/assets/...
https://ayoubnacer99.github.io/me/images/...
https://ayoubnacer99.github.io/me/models/...
https://ayoubnacer99.github.io/me/lastversionCV.pdf
```

## 6. Update the portfolio

For normal content changes:

1. Edit the relevant files in `src/` or `public/`.
2. Run a local check:

   ```bash
   npm ci
   npm run build
   ```

3. Commit and push:

   ```bash
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```

GitHub Pages updates automatically after the workflow succeeds.

If you rename the repository, you must also change the Vite `base` in `vite.config.ts` and the React Router basename in `src/App.tsx` to match the new repository name.

## 7. Contact form and chat notes

- The contact form uses the public FormSubmit AJAX endpoint. No API key or secret is stored in the repository.
- The first time a form is submitted, FormSubmit may send a confirmation email to the configured address. Approve it if needed.
- The Play page chat calls `/api/chat`. GitHub Pages hosts static files only, so that backend endpoint is not available there. The chat keeps its existing graceful error message. Add a separate backend or serverless function later if you want the chat to work online.

## 8. Custom domain

To use a custom domain:

1. In the repository, go to **Settings** → **Pages**.
2. Under **Custom domain**, enter your domain, for example `example.com`, and save.
3. Configure DNS with your domain registrar:
   - For an apex domain such as `example.com`, add A records to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - For `www.example.com`, add a CNAME record pointing to `AYOUBNACER99.github.io`.
4. Wait for DNS to propagate, then enable **Enforce HTTPS** in GitHub Pages settings.

Important: a GitHub Pages custom domain for this project serves the site at the domain root, not at `/me/`. Before using one, change both of these values from `/me/` to `/`:

- `base` in `vite.config.ts`
- the React Router basename in `src/App.tsx`

Then commit and push. `src/utils/basePath.ts` will pick up the new base automatically.

## 9. Security

- No credentials, tokens, or API keys are stored in the workflow.
- The workflow uses the default `GITHUB_TOKEN` with the minimum Pages permissions it needs.
- `OLD-portfolio/` was not modified by this deployment setup.
