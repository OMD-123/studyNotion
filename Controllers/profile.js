const User = require('../models/User');
const Profile = require('../models/profile');



exports.updateProfile=async(req,res)=>{

    try{

        const {gender,DOB,about,contactNumber}=req.body;
        const userID=req.user.id;

        const userDetails=await User.findById(userID);
        const profileID= userDetails.additionalDetails;
        const profilDetails=await Profile.findById(profileID);

        profilDetails.gender=gender;
        profilDetails.DOB=DOB;
        profilDetails.about=about;
        profilDetails.contactNumber=contactNumber;
        await profilDetails.save();


        res.status(200).json({
            success:true,
            message:"profile updated succesfully",
            profileDetails: profilDetails
        })  


    }

    catch(err){
        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while updating the profile"
        });




    }



}


exports.deleteAccount=async(req,res)=>{
    try{
        const userID=req.user.id;

        if(!userID){
            return res.status(402).json({
                success:false,
                message:"user is not logged in"
            });
        }

        const userdetails=await User.findById(userID);
        if(!userdetails){
            return res.status(402).json({
                success:false,
                message:"user not found"
            });
        }
        const userprofileID=userdetails.additionalDetails;
//todo delete the enroll user from studetn enroll

        await Profile.findByIdAndDelete(userprofileID);
        await User.findByIdAndDelete(userID);
        return res.status(200).json({   
               
                success:true,
                message:"user deleted succesfully"

            });

          





    }



    catch(err){


        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while deleting the user"
        });
    }
}

exports.getAllUserDetails=async(req,res)=>{


    try{
        const id=req.user.id;


        const userDetails=await User.findById(id).populate('additionalDetails');
           
        return res.status(200).json({
            message:"user details fetched succesfully",
            success:true,
            userDetails
        })





    }

    catch(err){
        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while fetching the user details"
        });

    }

}

exports.updateDisplayPicture=async(req,res)=>{
    return res.status(501).json({
        success:false,
        message:"updateDisplayPicture not implemented"
    });
}

exports.getEnrolledCourses=async(req,res)=>{
    return res.status(501).json({
        success:false,
        message:"getEnrolledCourses not implemented"
    });
}

exports.instructorDashboard=async(req,res)=>{
    return res.status(501).json({
        success:false,
        message:"instructorDashboard not implemented"
    });
}
