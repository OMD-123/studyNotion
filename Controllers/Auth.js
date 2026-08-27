

const User = require("../models/User");
const Otp = require("../models/Otp");
const profile = require("../models/profile");
const otpgenrator = require("otp-generator");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const mailsender=require("../Utills/mailSender");










//sendotp

    exports.sendOtp=async(req,res)=>{

                //featch email from user body

                try{


                const {email} = req.body;
                if(!email){
                    return res.status(400).json({ success:false, message: "email is required" });
                }
                const emailLower = String(email).toLowerCase().trim();



                //check user already exists (normalize email)
                const checkpresent = await User.findOne({ email: emailLower });
                //if user already present
                if(checkpresent){
                    return res.status(401).json({
                        success:false,
                        message:"user already present"
                    });

                }
                 //otp generator
                    let otpCode = otpgenrator.generate(6, {
                        upperCaseAlphabets: false,
                        lowerCaseAlphabets: false,
                        specialChars: false,
                    });
        
            console.log("otp is the", otpCode);

            let result = await Otp.findOne({ otp: otpCode });

            while (result) {
                otpCode = otpgenrator.generate(6, {
                    upperCaseAlphabets: false,
                    lowerCaseAlphabets: false,
                    specialChars: false,
                });
                result = await Otp.findOne({ otp: otpCode });
            }

            const otppayload = { email: emailLower, otp: otpCode };

            //create and entry in db for otp

            const otpbody = await Otp.create(otppayload);
            console.log("otp body is",otpbody);

            res.status(200).json({
                success:true,
                message:"otp send succesfully",
                         otpCode
                
            })

            }

            catch(err){
                console.log("error during formation of otp:",err)
                return res.status(500).json({
                    success:false,
                    message:"error during sending of the otp", err
                })
            }
           


            }


            
            
            
            
            //sigh up

            exports.signup=async(req,res)=>{

                try{

                                    const {
                                        email,
                                        otp,
                    firstname,
                    lastname,
                    password,
                    confirmpassword,
                    contactnumber,
                    accounttype,
                    accountType,
                    Firstname,
                    Lastname,
                    additonaldetails
                  } = req.body;

                  const firstName = firstname || Firstname;
                  const lastName = lastname || Lastname;
                  const accountTypeValue = accounttype || accountType;

                  //validate all
                  if (!firstName || !lastName || !otp || !password || !confirmpassword || !contactnumber || !email || !accountTypeValue) {
                    return res.status(403).json({
                      success: false,
                      message: "all fields are required"
                    });
                  }

                

                  //check both password and the confirm passwaord
                    if(password!=confirmpassword){
                        return res.status(400).json({
                            success:false,
                            message:("password is not matching"),
                           
                        });
                         console.log("errror here"  )

                    }

                       //check user already exists (normalize email)
                       const emailLower = String(email).toLowerCase().trim();

                       const exitstinguser= await User.findOne({ email: emailLower });
                   if(exitstinguser){
                    return res.status(400).json({
                        success:false,
                        message:"user already exits"
                          
                    });
                   }

                   //find most recent otp
                       const recentotp = await Otp.findOne({ email: emailLower }).sort({ createdAt: -1 });

                   console.log(recentotp);

                   //validate
                   if (!recentotp) {
                    return res.status(400).json({
                        success:false,
                        message:"otp not generated yet"
                    });
                   } else if (otp !== recentotp.otp) {
                    return res.status(400).json({
                        success:false,
                        message:"invalid otp"
                    });
                   }

                   

                   //hash the password
                   const hashedpass= await bcrypt.hash(password,10);


                   const userProfile = await profile.create({
                        gender: null,
                        DOB: null,
                        about: null,
                        contactNumber: null
                   });

                   let approved = "";
                   approved === "instructor" ? (approved = false) : approved = true;
                   //create db entry

                         const user = await User.create({
                             FirstName: firstName,
                             LastName: lastName,
                             email: emailLower,
                             password: hashedpass,
                             contactnumber,
                             accountType: accountTypeValue,
                             additionalDetails: userProfile._id,
                             image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`
                         });
                     return res.status(200).json({
                        success:true,
                        message:"user register succesfully",
                        user
                    })


                   

                    



                }



                catch(err){
                    console.log("erroe is here"  ,err);
                       return res.status(400).json({
                        success:false,
                        message:"user cant registerd ,pleasae try again",
                        
                    })


                }

            }









            //login

            exports.login=async(req,res)=>{
                try{

                     const { email, password } = req.body;

                     if (!email || !password) {
                        return res.status(403).json({
                            success:false,
                            message: "enter email and password"
                        });
                     }

                     const user = await User.findOne({ email }).populate("additionalDetails");
                     
                        if(!user){
                                return res.status(401).json({
                            success:false,
                            message: "user not found"
                        });


                        }

                      if(await bcrypt.compare(password,user.password)){
                        const payload={
                            email: user.email,
                            accountType: user.accountType,
                            id: user._id

                        }
                         
                        

                            
                            const token=jwt.sign(payload,
                                process.env.JWT_SECREAT,{
                                expiresIn:"2h"
                                });
                            user.token=token,
                            user.password=undefined

                        

                        const option = {
                            expires: new Date(Date.now() + 3*24*60*60*1000),
                            httpOnly: true
                        };

                        res.cookie("token", token, option).status(200).json({
                            success:true,
                            token,
                            user,
                            message:"logged in successfully"
                        });
                        }
                    

                        else{
                            return res.status(401).json({
                                sucess:true,
                                message:"password is incorrect"
                            })
                        }

                

                }


                catch(err){
                    console.log("error is here", err)
                     return res.status(401).json({
                                sucess:false,
                                message:"login failure please try again"
                            }); 
                        }

                }
            




//change passward

exports.changepasss=async(req,res)=>{

    const {password,newpassword,confirmpassword}=req.body


    if(!oldpassword || !newpassword || !confirmpassword){
        res.status(400).json({
            success:false,
            message:"enter all field"
        })
    }


        if(confirmpassword!==newpassword){
            res.status(402).json({
                success:false,
                message:"password is not matching"

            })
        }


        //chckign tha user is logged in or not

    const userlogged= await User.findById(req.user.id);
    if(!userlogged){
        res.status(402).json({
            success:false,
            message:"user is not found"
        })
    }

    const isverify=await bcrypt.compare(oldpassword,user.password);

    if(!isverify){
        res.status(400).json({
            success:false,
            message:"newpassword not maching with the oldone"
        })
    }


    const hashnewpass=await bcrypt.hash(newpassword,10)

    await User.findByIdAndUpadate(
        req.user.id,
        {
            password:hashnewpass,
            new:true

        }
    )

    await mailsender(user.email,
        "password upadted successfully"
    )



}


 
