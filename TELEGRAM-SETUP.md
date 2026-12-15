# Telegram onboarding — Flight Hunter MY

## Create your bot
1. Open https://t.me/BotFather
2. Send `/newbot`.
3. Display name: `Flight Hunter MY`.
4. Requested username: `FlightHunterMYBot` (must be available). If taken, try `FlightHunter_MY_Bot`.
5. Store the token in your backend host's secret/environment settings as `TELEGRAM_BOT_TOKEN`. Never put it in frontend JavaScript, GitHub commits, screenshots, or public chat.

## Suggested BotFather profile
Description:
`Find unusually cheap flights departing from Malaysia. Get verified deal alerts, flexible-date discoveries and fare-drop notifications from Flight Hunter MY.`

About:
`Malaysia-wide flight deal alerts.`

Suggested commands (set with BotFather `/setcommands`):
```text
start - Connect to Flight Hunter MY
deals - View the latest flight deals
subscribe - Enable flight alerts
unsubscribe - Pause flight alerts
settings - Manage alert preferences
help - Get help using the bot
```

## Friend onboarding
After the bot is deployed and its webhook is configured, share:
`https://t.me/FlightHunterMYBot?start=join`

Each friend must press Start before the bot can send them private messages. Telegram deep links support a `start` parameter. For individual subscribers, the backend must store each user's Telegram chat ID and consent, and support unsubscribe. Do not broadcast to people who have not opted in.

## Important current limitation
This project currently contains a PWA and an hourly backend scheduler scaffold. The Telegram webhook, subscriber database, and live alert dispatch still need implementation and deployment. Creating the bot alone does not activate flight alerts.
