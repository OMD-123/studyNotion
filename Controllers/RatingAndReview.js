const RatingAndReview=require("../models/RatingAndReview");
const course=require("../models/courses");
const User=require("../models/User")


exports.CreateRatingAndReview=async(req,res)=>{

    const {courseId, rating,review}=req.body;
    const userId=req.user.id

try{
    
    const userdetails=await User.findOne(
        {_id:courseId,
            studentEnrolled:{$elemMatch:{$eq:userId}}
        }

    );
    
    //check that user enrolled to the course
    if(!userdetails){
        return res.status(402).json({
            success:false,
            message:"user is not enrolled in the course"
        })
    }

    const alreadyReviwed=await  RatingAndReview.findOne({
        user:userId,

        course:courseId
    })

    if(alreadyReviwed){
        return res.status(400).json({
            success:false,
            message:"course already reviwed by user"

        });

    }

    const ratingReview=await  RatingAndReview.create(
        {rating,review, 
        course:courseId,
        useer:userId}
    )

    await course.findByIdAndUpdate1(courseId,
          {
            $push:{
                RatingAndReview:ratingReview._id,
            }
          },{new:true}
    );


 return res.status(200).json({
            success:true,
            message:"rating and review succesfully created",
            ratingReview

        });


}

catch(err){
    console.log("error is" ,err)
     return res.status(400).json({
            success:false,
            message:"cant able to form the rating and review"

        });

    }

}




exports.getAverageRating=async(req,res)=>{


    try{

        const {courseId}=req.body
        // const courseId=req.body.courseID

        //calculate the rating

        const result=await  RatingAndReview.aggregate([
            {
                $match:{
                    course:new mongoose.type.objectId(courseId)
                },
               
            },

            {
                $group:{
                    _id:null,
                    averageRating:{$avg:"$rating"},


                }
            }
        ]);

        if(result.length>0){

             return res.status(200).json({
            success:true,
            message:"average rating succesfully find",
            averageRating:result[0].averageRating

        });

        }

        //if no ratign revirer exits
         return res.status(200).json({
            success:true,
            message:"average rating is o, no more given till now",
           

        });

    }

    catch(err){
         console.log("error is" ,err)
     return res.status(400).json({
            success:false,
            message:"cant able to form the rating and review"

        });

    }



}

//get all ratingadmm reviwes

exports.getAllRating=async(req,res)=>{

try{

    const allrating=(await RatingAndReview.find({})).Sort({rating:"desc"})
                        .populate({
                            path:"User",
                            select:"firstName,lastname,email,image"
                        })
                        .populate({
                            path:"course",
                            select:"Coursetitle"

                        })


                         
     return res.status(200).json({
            success:true,
            message:"all rating and reviwe featch succesfully"

        });



}


catch(err){


     console.log("error is" ,err)
     return res.status(400).json({
            success:false,
            message:"cant able to form the rating and review"

        });






}

}