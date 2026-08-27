const nodemailer=require('nodemailer');
require('dotenv').config();

const mailsender=async(email,title,body)=>{


        try{
            const transporter=nodemailer.createTransport({
                host:process.env.SMTP_HOST,
                port:process.env.SMTP_PORT,
                auth:{
                    user:process.env.SMTP_USER,
                    pass:process.env.SMTP_PASS
                }
            });

            const info= await transporter.sendMail({
                from: process.env.SMTP_FROM || "no-reply@studynotion.com",
                to: email,
                subject: title,
                text: title,
    
                html: `<p>${body}</p>`
            });
            console.log("info",info);
            return info;

        }

        catch(err){
            console.log("error in sending mail",err);
        }
       



}
module.exports = mailsender;