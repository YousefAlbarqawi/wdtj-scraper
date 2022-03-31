const express = require("express");
const router = express.Router()
const request = require("request-promise")

router.get("/", (req, res) => {
    res.render("home")
 })
 
router.post("/response", async (req, res) => {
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

module.exports = router;