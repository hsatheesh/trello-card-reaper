# Card Reaper — a Trello Power-Up that deletes cards permanently

Adds a **"Delete permanently"** button to the front of every Trello card.
Unlike Trello's built-in delete (which archives), this calls
`DELETE /1/cards/{id}` on the Trello REST API — the card is gone for good
and never lands in the Archive.

Everything is static HTML/JS, so it hosts free on **GitHub Pages**.

## Files

| File | Purpose |
|---|---|
| `index.html` | The Power-Up iframe connector Trello loads |
| `client.js` | Registers the `card-buttons` capability |
| `delete.html` / `delete.js` | Confirmation popup that performs the DELETE call |
| `config.js` | Your Trello API key + app name (the only file you edit) |

## Setup (one time, ~10 minutes)

### 1. Host it on GitHub Pages

1. Create a **public** GitHub repo (free Pages requires public repos —
   see the note about the API key below).
2. Upload all files in this folder to the repo root.
3. Repo → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)` → Save.
4. Wait ~1 minute, then note your site URL, e.g.
   `https://YOUR-USERNAME.github.io/YOUR-REPO/`
   (make sure it loads — you should see a blank page).

### 2. Register the Power-Up in Trello

1. Go to **https://trello.com/apps/admin** → **New**.
2. Choose **"My app will use Power-Up capabilities"**.
3. Set **Iframe Connector URL** to your GitHub Pages URL (include the
   trailing slash / `index.html` if that's what loads).
4. Fill in the name and click **Create**. (You may be asked to accept the
   Joint Development Agreement — it's a formality for personal apps.)

### 3. Get an API key and enable the capability

1. In your new app, open the **Trello Auth** tab → **Generate a new API key**.
   Copy the key.
2. Open the **Capabilities** tab → enable **card-buttons**.
3. Paste the key into `config.js` (`window.APP_KEY`) and commit to GitHub.

> **Is a public repo a problem?** The API key only *identifies* your app;
> it grants no access. Deleting a card still requires your personal
> authorization, which Trello stores on its side. If you'd rather keep it
> private, GitHub Pages on a private repo requires a paid plan — an
> alternative is hosting the same files free on Cloudflare Pages.

### 4. Use it

1. In Trello, open a board **in the workspace that owns the app**.
2. **Power-Ups** menu (top right of the board) → enable **Card Reaper**.
   (Workspace-restricted apps like this one are exactly what personal
   Power-Ups look like now — no public directory listing.)
3. Open any card → click **Delete permanently**.
4. First time only: Trello asks you to authorize the app (one consent
   popup). After that, click → confirm → gone.

## Notes & limits

- **Deletion is irreversible** and bypasses the Archive by design.
- You must be a member of the card's board with permission to delete it —
  Trello enforces this server-side.
- The app only appears on boards in the workspace registered in step 2.
- Client library is loaded from Trello's official CDN
  (`https://p.trellocdn.com/power-up.min.js`). Older tutorials reference
  `p.trello.com/power-up.min.js` — that domain is dead; don't use it.