export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const country = request.headers.get("cf-ipcountry") || "";
    const acceptLang = request.headers.get("accept-language") || "";
    const arCountries = ["AE","SA","EG","KW","QA","BH","OM","JO","LB","IQ","LY","YE","SD","MA","DZ","TN"];
    if (arCountries.includes(country) && !url.pathname.startsWith("/ar/")) {
      url.pathname = "/ar/index.html";
      return Response.redirect(url.toString(), 302);
    }
    return env.ASSETS.fetch(request);
  }
};