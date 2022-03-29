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

app.post("/data/response", async (req, res) => {
   try {
      const {inputData, isJSON} = req.body 
      const response = await request(`${base_url}&url=${inputData}`)     
      if(isJSON) {
         res.json(JSON.parse(response))
      } else {
         res.json(response)
      }              
   } catch(err) {
      console.log(err)
   }
})

app.get("/get/response", async (req, res) => {
   try {
      const { url } = req.query
      const response = await request(`${base_url}&url=${url}`)
      console.log(response)                   
      res.json(JSON.parse(response))
   } catch(err) {
      console.log(err)
   }
})

const port = process.env.PORT || 3000

app.listen(port, () => {
   console.log(`working on port ${port}`)                             
})