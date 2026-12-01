const { buildUrl, getText } = require("./http.js")
const ExpressError = require("./ExpressError.js")

// Fetches a page through ScraperAPI. The form pages use the server's key, the
// /api routes use the key the caller sends.
async function scrape(targetUrl, apiKey = process.env.API_KEY) {
    if (!apiKey) throw new ExpressError("A ScraperAPI key is required", 400)
    const url = buildUrl("https://api.scraperapi.com/", {
        api_key: apiKey,
        autoparse: "true",
        url: targetUrl.toString(),
    })
    return getText(url)
}

module.exports = { scrape }
