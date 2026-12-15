// Integration boundary: add authorised partner API adapters here.
// Do not scrape sites or bypass CAPTCHAs, logins, rate limits, or terms.
const SOURCES=["Google Flights","Skyscanner","KAYAK","momondo","Kiwi.com","Wego","Traveloka","Trip.com","Expedia","Priceline","CheapOair","Aviasales"];
export async function scanAllSources(){
  const configured=[];
  if(process.env.AMADEUS_CLIENT_ID&&process.env.AMADEUS_CLIENT_SECRET) configured.push("Amadeus");
  if(process.env.DUFFEL_ACCESS_TOKEN) configured.push("Duffel");
  // TODO: call configured provider adapters; fan out origins x destinations x flexible dates.
  // TODO: normalise currency, taxes, baggage, stops, ticket type and self-transfer risks.
  // TODO: persist observed prices; compare to rolling route/date baselines.
  // TODO: recheck candidate deals against seller checkout before alerting.
  // TODO: deduplicate alerts and send through Telegram, email and Web Push.
  return {configuredProviders:configured,platforms:SOURCES,scanned:0,deals:[],note:"No live fare adapters configured. Add approved API credentials before enabling alerts."};
}
