const express = require("express")
const router = express.Router()
const { httpUrl } = require("../utils/http.js")
const { scrape } = require("../utils/scraperApi.js")

function send(res, body, isJSON) {
    if (isJSON && isJSON !== "false") {
        try {
            return res.json(JSON.parse(body))
        } catch {
            // the page was not JSON, fall through and return it as text
        }
    }
    res.json(body)
}

router.get("/", (req, res) => {
    res.render("home")
})

router.post("/scraper/response", async (req, res, next) => {
    try {
        const { inputData, isJSON } = req.body
        const body = await scrape(httpUrl(inputData))
        send(res, body, isJSON)
    } catch (err) {
        next(err)
    }
})

router.get("/api/scraper", async (req, res, next) => {
    try {
        const { url, scraperApiKey, isJSON } = req.query
        const body = await scrape(httpUrl(url), scraperApiKey)
        send(res, body, isJSON)
    } catch (err) {
        next(err)
    }
})

router.get("/api", (req, res) => {
    res.render("api")
})

module.exports = router
