const EZOIC_ADS_TXT_URL =
  "https://srv.adstxtmanager.com/19390/jawlinecheck.com";

export function GET() {
  return Response.redirect(EZOIC_ADS_TXT_URL, 301);
}

export function HEAD() {
  return Response.redirect(EZOIC_ADS_TXT_URL, 301);
}
