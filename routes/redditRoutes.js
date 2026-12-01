const express = require("express")
const router = express.Router()
const { segment, httpUrl, getJSON } = require("../utils/http.js")

const REDDIT = "https://www.reddit.com"
const REDDIT_HOSTS = ["www.reddit.com", "reddit.com", "old.reddit.com"]

const subredditUrl = (sub) => `${REDDIT}/r/${segment(sub)}/.json`
const postUrl = (sub, post) => `${REDDIT}/r/${segment(sub)}/comments/${segment(post)}/.json`
const userUrl = (user) => `${REDDIT}/user/${segment(user)}/.json`

// A post link pasted by the user. Only reddit.com is allowed, so this can't be
// used to make the server request any URL someone sends it.
function postUriUrl(uri) {
    const url = httpUrl(uri, REDDIT_HOSTS)
    url.protocol = "https:"
    url.search = ""
    url.pathname = url.pathname.replace(/\/+$/, "") + "/.json"
    return url
}

router.get("/reddit", (req, res) => {
    res.render("reddit")
})

router.post("/reddit/subreddit/response", async (req, res, next) => {
    try {
        res.json(await getJSON(subredditUrl(req.body.redditSubreddit)))
    } catch (err) {
        next(err)
    }
})

router.post("/reddit/post/response", async (req, res, next) => {
    try {
        const { redditSubreddit, redditPostIdPostName } = req.body
        res.json(await getJSON(postUrl(redditSubreddit, redditPostIdPostName)))
    } catch (err) {
        next(err)
    }
})

router.post("/reddit/post/uri/response", async (req, res, next) => {
    try {
        res.json(await getJSON(postUriUrl(req.body.redditPostUri)))
    } catch (err) {
        next(err)
    }
})

router.post("/reddit/user/response", async (req, res, next) => {
    try {
        res.json(await getJSON(userUrl(req.body.redditUser)))
    } catch (err) {
        next(err)
    }
})

router.get("/api/reddit/subreddit", async (req, res, next) => {
    try {
        res.json(await getJSON(subredditUrl(req.query.subreddit)))
    } catch (err) {
        next(err)
    }
})

router.get("/api/reddit/post", async (req, res, next) => {
    try {
        const { subreddit, postIdPostName } = req.query
        res.json(await getJSON(postUrl(subreddit, postIdPostName)))
    } catch (err) {
        next(err)
    }
})

router.get("/api/reddit/post/uri", async (req, res, next) => {
    try {
        res.json(await getJSON(postUriUrl(req.query.postUri)))
    } catch (err) {
        next(err)
    }
})

router.get("/api/reddit/user", async (req, res, next) => {
    try {
        res.json(await getJSON(userUrl(req.query.user)))
    } catch (err) {
        next(err)
    }
})

module.exports = router
