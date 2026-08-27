// Import the required modules
const express = require("express")
const router = express.Router()

const { CapturePayment, verifyPayment } = require("../controllers/Payment")
const { auth, isInstructor, isStudent, isAdmin } = require("../Middleware/auth")
router.post("/capturePayment", auth, isStudent, CapturePayment)
router.post("/verifyPayment", auth, isStudent, verifyPayment)
// TODO: add sendPaymentSuccessEmail handler to controllers/Payment.js or remove this route
// router.post("/sendPaymentSuccessEmail", auth, isStudent, sendPaymentSuccessEmail);

module.exports = router