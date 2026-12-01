const express = require("express")
const router = express.Router()
const { buildUrl, getJSON } = require("../utils/http.js")
const ExpressError = require("../utils/ExpressError.js")

const YOUTUBE = "https://youtube.googleapis.com/youtube/v3"

function youtube(resource, params) {
    for (const value of Object.values(params)) {
        if (!value) throw new ExpressError("Missing a required value", 400)
    }
    return getJSON(buildUrl(`${YOUTUBE}/${resource}`, { ...params, key: process.env.YOUTUBE_API_KEY }))
}

const channel = (id) => youtube("channels", { part: "snippet,contentDetails,statistics", id })
const playlists = (channelId) => youtube("playlists", { part: "snippet,contentDetails", channelId, maxResults: "25" })
const activities = (channelId) => youtube("activities", { part: "snippet,contentDetails", channelId, maxResults: "25" })
const video = (id) => youtube("videos", { part: "snippet,contentDetails,statistics", id })
const comments = (videoId) => youtube("commentThreads", { part: "snippet,replies", videoId })

// Each lookup is exposed twice: a POST for the form page and a GET for the API.
const lookups = [
    { form: "/youtube/channelid/response", api: "/api/youtube/channelid", field: "youtubeChannelId", param: "channelId", run: channel },
    { form: "/youtube/channelid/playlists/response", api: "/api/youtube/channelid/playlists", field: "youtubeChannelId", param: "channelId", run: playlists },
    { form: "/youtube/channelid/activities/response", api: "/api/youtube/channelid/activites", field: "youtubeChannelId", param: "channelId", run: activities },
    { form: "/youtube/videoid/response", api: "/api/youtube/videoid", field: "youtubeVideoId", param: "videoId", run: video },
    { form: "/youtube/videoid/comments/response", api: "/api/youtube/videoid/comments", field: "youtubeVideoId", param: "videoId", run: comments },
]

router.get("/youtube", (req, res) => {
    res.render("youtube")
})

for (const { form, api, field, param, run } of lookups) {
    router.post(form, async (req, res, next) => {
        try {
            res.json(await run(req.body[field]))
        } catch (err) {
            next(err)
        }
    })

    router.get(api, async (req, res, next) => {
        try {
            res.json(await run(req.query[param]))
        } catch (err) {
            next(err)
        }
    })
}

module.exports = router
