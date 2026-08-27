
const jwt=require("jsonwebtoken");
require("dotenv").config();
const User=require("../models/User");
const auth=require("../Controllers/Auth");

//auth
exports.auth=async(req,res,next)=>{
 
    try{
        const token = req.cookies?.token || req.body.token || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(402).json({
                success:false,
                message:"token is invalid"
            });
        }

        try{
            const decode = jwt.verify(token, process.env.JWT_SECREAT);
            console.log("decode is here", decode);
            req.user = decode;
        }
        catch(err){
            return res.status(402).json({
                success:false,
                message:"token is invalid"
            });
        }

        next();
    }

    catch(err){
        console.log("error during the auth",err);
         res.status(402).json({
                            success:false,
                            message:"somwthing went wrong while validating the token"
                        });


    }
}



//student
exports.isStudent=async(req,res,next)=>{

    try{
        if(req.user.accountType!=="isStudent"){
             res.status(402).json({
                            success:false,
                            message:"protected route student only"
                        });

        }

        next();



    }

    catch(err){
         res.status(402).json({
                            success:false,
                            message:"only student can entered here"
                        });

    }


}





// admin
exports.isAdmin=async(req,res,next)=>{

    try{
        if(req.user.accountType!=="Admin"){
             res.status(402).json({
                            success:false,
                            message:"protected route Admin only"
                        });

        }

        next();

    }

                         catch(err){
                        res.status(402).json({
                            success:false,
                            message:"only Admin can entered here"
                        });

    }


}


//isinstructor
exports.isInstructor=async(req,res,next)=>{

    try{
        if(req.user.accountType!=="Instructor"){
             res.status(402).json({
                            success:false,
                            message:"protected route Instructor only"
                        });

        }

        next();
 
    }

    catch(err){
         res.status(402).json({
                            success:false,
                            message:"only Instructor can entered here"
                        });

    }


}
