const express = require("express")
const router = express.Router()
const { segment, buildUrl, getJSON } = require("../utils/http.js")

// Twitter (X) API v2 with an app bearer token. This replaces the twitter.js
// client, which is no longer maintained.
const TWITTER = "https://api.twitter.com/2"

function twitter(path, params) {
    return getJSON(buildUrl(`${TWITTER}/${path}`, params), {
        headers: { Authorization: `Bearer ${process.env.TWITTER_BEARER_KEY}` },
    })
}

const user = (username) =>
    twitter(`users/by/username/${segment(username)}`, {
        "user.fields": "created_at,description,location,profile_image_url,public_metrics,verified",
    })

const tweet = (id) =>
    twitter(`tweets/${segment(id)}`, {
        "tweet.fields": "author_id,created_at,public_metrics,lang",
    })

router.get("/twitter", (req, res) => {
    res.render("twitter")
})

router.post("/twitter/user/response", async (req, res, next) => {
    try {
        res.json(await user(req.body.twitterUserName))
    } catch (err) {
        next(err)
    }
})

router.post("/twitter/post/response", async (req, res, next) => {
    try {
        res.json(await tweet(req.body.twitterPostId))
    } catch (err) {
        next(err)
    }
})

router.get("/api/twitter/user", async (req, res, next) => {
    try {
        res.json(await user(req.query.userName))
    } catch (err) {
        next(err)
    }
})

router.get("/api/twitter/post", async (req, res, next) => {
    try {
        res.json(await tweet(req.query.postId))
    } catch (err) {
        next(err)
    }
})

module.exports = router
