const express = require("express")
const router = express.Router()
const { segment } = require("../utils/http.js")
const { scrape } = require("../utils/scraperApi.js")
const ExpressError = require("../utils/ExpressError.js")

const AMAZON = "https://www.amazon.com"

const productUrl = (id) => `${AMAZON}/dp/${segment(id)}/`
const reviewsUrl = (id) => `${AMAZON}/product-reviews/${segment(id)}/`
const storeUrl = (name, id) => `${AMAZON}/stores/${segment(name)}/page/${segment(id)}?ref_=ast_bln`

async function scrapeJSON(url, apiKey) {
    const body = await scrape(url, apiKey)
    try {
        return JSON.parse(body)
    } catch {
        throw new ExpressError("ScraperAPI did not return JSON for this page", 502)
    }
}

router.get("/amazon", (req, res) => {
    res.render("amazon")
})

router.post("/amazon/product/response", async (req, res, next) => {
    try {
        res.json(await scrapeJSON(productUrl(req.body.amazonProductId)))
    } catch (err) {
        next(err)
    }
})

router.post("/amazon/product/reviews/response", async (req, res, next) => {
    try {
        res.json(await scrapeJSON(reviewsUrl(req.body.amazonProductId)))
    } catch (err) {
        next(err)
    }
})

router.post("/amazon/store/response", async (req, res, next) => {
    try {
        const { amazonStoreName, amazonStoreId } = req.body
        res.json(await scrapeJSON(storeUrl(amazonStoreName, amazonStoreId)))
    } catch (err) {
        next(err)
    }
})

router.get("/api/amazon/product", async (req, res, next) => {
    try {
        const { productId, scraperApiKey } = req.query
        res.json(await scrapeJSON(productUrl(productId), scraperApiKey))
    } catch (err) {
        next(err)
    }
})

router.get("/api/amazon/product/reviews", async (req, res, next) => {
    try {
        const { productId, scraperApiKey } = req.query
        res.json(await scrapeJSON(reviewsUrl(productId), scraperApiKey))
    } catch (err) {
        next(err)
    }
})

router.get("/api/amazon/store", async (req, res, next) => {
    try {
        const { storeName, storeId, scraperApiKey } = req.query
        res.json(await scrapeJSON(storeUrl(storeName, storeId), scraperApiKey))
    } catch (err) {
        next(err)
    }
})

module.exports = router
