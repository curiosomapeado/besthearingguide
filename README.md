# Best Hearing Guide (`besthearingguide.com`)

A clean, static, single-page editorial affiliate guide built for high readability (adults 50–80), zero external trackers, and instant deployment on Netlify.

## Project Structure

- `index.html` — Semantic single-page editorial layout (Top Bar, Hero, Context & Listener Notes, Evaluation Checklist, Legal & Compliance Footer).
- `styles.css` — High-contrast, responsive stylesheet using system typography (zero external font or tracker requests).
- `app.js` — Contains the central `SITE_CONFIG` block at the top of the file to update `AFFILIATE_URL`, `BRAND_NAME`, `DOMAIN`, `CONTACT_EMAIL`, and `COMPLAINT_NOTICE` in one place.
- `netlify.toml` — Static publishing configuration and security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy).

## Updating Configuration

Open `app.js` and edit the `SITE_CONFIG` object at the top of the file:

```js
const SITE_CONFIG = {
  AFFILIATE_URL: "https://sonovive24.com/text.php?aff=esdrasvv&cam=BHG_Google_US",
  BRAND_NAME: "Best Hearing Guide",
  DOMAIN: "besthearingguide.com",
  CONTACT_EMAIL: "editorial@besthearingguide.com",
  COMPLAINT_NOTICE: "..."
};
```

> **Tip:** The matching fallback values in `index.html` are already pre-filled so the page works even if JavaScript is disabled.

## Deploying on Netlify

### Option 1: Drag-and-Drop (Fastest)
1. Log in to [Netlify](https://app.netlify.com/).
2. Go to **Sites** and select **Add new site** -> **Deploy manually**.
3. Drag and drop this entire project folder (`index.html`, `styles.css`, `app.js`, `netlify.toml`, `README.md`) into the upload box.
4. Netlify will publish the site and give you a temporary `*.netlify.app` URL.

### Option 2: Git Repository (Recommended for Updates)
1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, click **Add new site** -> **Import an existing project**.
3. Select your repository.
4. Leave **Build command** empty and set **Publish directory** to `.` (automatically read from `netlify.toml`).
5. Click **Deploy site**.

## Connecting `besthearingguide.com`

1. In your Netlify site dashboard, go to **Domain management** -> **Add a domain**.
2. Enter `besthearingguide.com` and click **Verify** -> **Add domain**.
3. Choose one of the following DNS setups at your domain registrar (or use Netlify DNS):
   - **Netlify DNS (Recommended):** Update your registrar's nameservers to the four Netlify nameservers shown in the dashboard.
   - **External DNS:** Create these records at your registrar:
     - `A` record for `@` (`besthearingguide.com`) pointing to `75.2.60.5`
     - `CNAME` record for `www` pointing to your Netlify subdomain (e.g., `your-site-name.netlify.app`)
4. Once DNS propagates, go to **Domain management** -> **HTTPS** in Netlify and click **Verify DNS configuration** to provision your free Let's Encrypt SSL certificate.
5. Enable **Force HTTPS** so all visitors are served over `https://besthearingguide.com`.
