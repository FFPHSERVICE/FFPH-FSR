# FUJIFILM Medical Service — FSR & PMS Manager

Self-contained single-page web application for **FUJIFILM Philippines Inc. — Medical Business Systems** (FSR, PMS, X-Ray Checklist, Installation Report, Master Databases, and optional Supabase Cloud Sync).

## Files Included

- `index.html` — Complete self-contained application (renamed from `Fujifilm Medical Service — FSR & PMS Manager (3).html` so GitHub Pages serves it at the repository root URL).
- `.nojekyll` — Disables Jekyll processing on GitHub Pages so static assets deploy directly without build errors.
- `README.md` — Repository documentation and GitHub Pages deployment guide.

## Deploy on GitHub Web (GitHub Pages)

1. Create a new repository on GitHub (or open your existing repository).
2. Click **Add file → Upload files**.
3. Drag and drop `index.html`, `.nojekyll`, and `README.md` into the upload area (upload the extracted files, not the `.zip` archive itself), then click **Commit changes**.
4. Open **Settings → Pages** in your repository.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish your site at `https://<your-username>.github.io/<your-repo>/`.

## Fixing `Cloud: Local` on GitHub Pages

By default, `SUPABASE_DEFAULT_URL` and `SUPABASE_DEFAULT_ANON_KEY` in `index.html` are empty (`''`), so each browser starts in `Cloud: Local` mode.

- **Per-browser setup:** Click the **Cloud: Local** button in the top bar, enter your Supabase **Project URL** and **Anon Key**, save, and sign in.
- **Pre-configured for all engineers:** Edit `SUPABASE_DEFAULT_URL` and `SUPABASE_DEFAULT_ANON_KEY` near the bottom `<script>` in `index.html` before uploading so every visitor automatically connects to your Supabase project (`Cloud: Sign In` / `Cloud: Synced`).
