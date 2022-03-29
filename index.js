const express = require("express")
const app = express()
const path = require("path")
const request = require("request-promise")
require('dotenv').config();

const base_url = `http://api.scraperapi.com?api_key=${process.env.API_KEY}&autoparse=true`

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))


app.use(express.static(path.join(__dirname, "/public")))
app.use(express.urlencoded({extended: false}))
app.use(express.json())

app.get("/", (req, res) => {
   res.render("home")
})

const port = process.env.PORT || 3000

app.listen(port, () => {
   console.log(`working on port ${port}`)                             
})

// const response = await request(`${base_url}&url=https://www.amazon.com/dp/B08N5KWB9H/`)                    
//       res.json(JSON.parse(response))