const mongoose = require('mongoose');
const mailsender = require('../Utills/mailSender');
const otpTemplate = require('../mails/templates/emailVerificationTemplate');

require('dotenv').config();


const OtpSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true
    },
    otp:{
        type:String,
        required:true,
    },

    createdAt:{
        type:Date,
        default:Date.now,
        expires:300
    }

});

 async function sendverification(email, otp) {

    try {
        const htmlBody = otpTemplate(otp);
        const mailresponse = await mailsender(
            email,
            "StudyNotion OTP Verification",
            htmlBody
        );
        console.log("Verification email sent successfully:", mailresponse);

    } catch (err) {
        console.log("Error sending verification email: ", err);
        throw new Error("Error sending email");
    }

 }

 OtpSchema.pre('save', async function() {
    await sendverification(this.email, this.otp);
});




module.exports=mongoose.model("Otp",OtpSchema);
