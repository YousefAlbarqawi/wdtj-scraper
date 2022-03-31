const express = require("express")
const app = express()
const path = require("path")
const request = require("request-promise")
require('dotenv').config();

const youtubeRoutes = require("./routes/youtubeRoutes.js")
const homeRoutes = require("./routes/homeRoutes.js")

const ExpressError = require("./utils/ExpressError.js")

const base_url = `http://api.scraperapi.com?api_key=${process.env.API_KEY}&autoparse=true`

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))

app.use(express.static(path.join(__dirname, "/public")))
app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.use("/", youtubeRoutes)
app.use("/", homeRoutes)

app.get("/test", async (req, res) => {
   const response = await request(`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=A1kzr5ldsbU&key=AIzaSyDMzvrCiqnCdIgnS0paGPqz-Br8kLR2MGA`)
   const parsedResponse = JSON.parse(response)
   res.json(parsedResponse)
})

app.get("*", (req, res, next) => {
   next(new ExpressError("no such route sorry 404", 404))
})

app.use((err, req, res, next) => {
   const {message, status} = err
   res.status(status).render("error", {message, err})
})

const port = process.env.PORT || 3000

app.listen(port, () => {
   console.log(`working on port ${port}`)                             
})