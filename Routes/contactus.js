const express = require("express")
const router = express.Router()
const { contactUs } = require("../Controllers/contactus")

router.post("/contact", contactUs)

module.exports = router