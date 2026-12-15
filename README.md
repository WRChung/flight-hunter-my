# FLIGHT HUNTER MY

Mobile-first PWA prototype + hourly backend starter.

## What is included
- Responsive PWA interface with deal feed, filters, 16 Malaysian airport codes, 12 planned search sources and alert preferences.
- Service worker and web app manifest.
- Node/Express backend starter with an hourly `node-cron` schedule.
- Integration boundary for authorised fare APIs and multi-channel alert delivery.

## Important: demo vs live
The fares in the interface are fictional examples used only to demonstrate layout. No live prices are fetched and no alerts are currently sent. The 12 platforms are target sources, not active integrations. Each provider must be integrated through an authorised API, affiliate feed, or permitted link/search mechanism. Google Flights and several metasearch sites do not offer unrestricted public fare-search APIs. Do not scrape pages, bypass bot protection, or automate logged-in accounts contrary to provider terms.

## Run the PWA locally
Serve this folder over HTTPS (or localhost):
```bash
python -m http.server 8080
```
Open `http://localhost:8080`. Installability and push support require HTTPS in production.

## Run the backend
```bash
cd backend
cp .env.example .env
npm install
npm start
```
The backend defaults to `0 * * * *` (hourly). This starts a scheduler but does not produce real fares until provider adapters are implemented and credentials are configured.

## Production checklist
1. Deploy backend to an always-on host (Render, Fly.io, Railway, VPS, or equivalent). A static PWA host alone cannot run hourly scans.
2. Choose licensed fare-data providers. Evaluate Amadeus Self-Service, Duffel, Kiwi/Tequila (if eligible), and partner feeds. Coverage and commercial rights differ; do not assume these cover all 12 metasearch sites.
3. Implement provider adapters in `backend/scanner.js`; persist fares and historical baselines in PostgreSQL.
4. Add a queue, retries, rate limits, monitoring, currency conversion, and alert deduplication.
5. Implement Telegram Bot API delivery, email delivery via a transactional provider, and Web Push using VAPID. Obtain explicit recipient opt-ins.
6. Verify candidate error fares directly with the seller and mark as unconfirmed until checkout confirms the fare.
7. Add account authentication, secrets management, privacy policy and retention controls.

## Initial detection rules
Suggested initial flags (tune after collecting route history):
- Great deal: at least 30% below route/date baseline.
- Exceptional: at least 50% below baseline.
- Possible error fare: at least 60% below baseline OR statistically extreme versus multiple sources.
A percentage drop alone is not proof of an error fare. Recheck total price including taxes, baggage, payment fees, currency, self-transfer and checkout availability before sending an urgent alert.

## Malaysia origins
KUL, SZB, PEN, LGK, JHB, BKI, KCH, MYY, KBR, TGG, AOR, IPH, MKZ, LBU, TWU, SDK.

## Security
Never commit `.env`, API keys, bot tokens, VAPID private keys, or user email/chat IDs to source control.


## Free GitHub Pages deployment
1. Create a GitHub account and a **public** repository named `flight-hunter-my`.
2. Upload the contents of this project to the repository root (including `.github/workflows/pages.yml`).
3. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build/deployment source if prompted.
4. Push to the `main` branch. The workflow publishes the PWA.
5. The URL will be `https://YOUR-GITHUB-USERNAME.github.io/flight-hunter-my/`.
6. Open that URL on your phone and use the browser's **Add to Home Screen / Install app** option.

GitHub Pages hosts only the static PWA. It does not run the hourly backend or hold Telegram secrets. Deploy `backend/` separately to an always-on Node hosting service and configure secrets there.

See `TELEGRAM-SETUP.md` for BotFather onboarding and the current bot integration limitations.
