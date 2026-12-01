const ExpressError = require("./ExpressError.js")

// Builds the URL with URLSearchParams so every value is encoded. A value like
// "abc&api_key=x" stays one parameter instead of adding a new one.
function buildUrl(base, params = {}) {
    const url = new URL(base)
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) url.searchParams.set(key, value)
    }
    return url
}

// Encodes one path segment, so "../" or "?" in user input can't change the path.
function segment(value) {
    if (typeof value !== "string" || value.trim() === "") {
        throw new ExpressError("Missing a required value", 400)
    }
    return encodeURIComponent(value.trim())
}

// Only http and https, so the scraper can't be pointed at file:// or similar.
function httpUrl(value, allowedHosts) {
    let url
    try {
        url = new URL(value)
    } catch {
        throw new ExpressError("That is not a valid URL", 400)
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new ExpressError("Only http and https URLs are allowed", 400)
    }
    if (allowedHosts && !allowedHosts.includes(url.hostname)) {
        throw new ExpressError(`URL must be on ${allowedHosts.join(" or ")}`, 400)
    }
    return url
}

async function getText(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: { "User-Agent": "wdtj-scraper/1.0", ...options.headers },
        signal: AbortSignal.timeout(30_000),
    })
    if (!response.ok) {
        throw new ExpressError(`Upstream request failed with ${response.status}`, 502)
    }
    return response.text()
}

async function getJSON(url, options) {
    const text = await getText(url, options)
    try {
        return JSON.parse(text)
    } catch {
        throw new ExpressError("Upstream did not return JSON", 502)
    }
}

module.exports = { buildUrl, segment, httpUrl, getText, getJSON }
