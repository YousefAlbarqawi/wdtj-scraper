const express = require("express")
const app = express()
const path = require("path")
require("dotenv").config()


const youtubeRoutes = require("./routes/youtubeRoutes.js")
const redditRoutes = require("./routes/redditRoutes.js")
const twitterRoutes = require("./routes/twitterRoutes.js")
const amazonRoutes = require("./routes/amazonRoutes.js")
const homeRoutes = require("./routes/homeRoutes.js")

const ExpressError = require("./utils/ExpressError.js")


app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))

app.use(express.static(path.join(__dirname, "/public")))
app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.use("/", youtubeRoutes)
app.use("/", redditRoutes)
app.use("/", twitterRoutes)
app.use("/", amazonRoutes)
app.use("/", homeRoutes)

app.get("*", (req, res, next) => {
   next(new ExpressError("no such route sorry", 404))
})

app.use((err, req, res, next) => {
   const status = err.status || 500
   const message = err.message || "Something went wrong"
   res.status(status).render("error", {message, err})
})

const port = process.env.PORT || 3000

app.listen(port, () => {
   console.log(`working on port ${port}`)                             
})