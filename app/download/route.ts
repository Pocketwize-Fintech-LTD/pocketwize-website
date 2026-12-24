import { STORES } from "../stores";

// getpocketwize.com/download (the QR code on the site): iPhones and iPads go to the App
// Store, Android to Google Play, anything else to the download section of the home page.
export async function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const to = /iPhone|iPad|iPod/i.test(ua)
    ? STORES.apple
    : /Android/i.test(ua)
      ? STORES.google
      : new URL("/#download", request.url).toString();
  return Response.redirect(to, 302);
}
