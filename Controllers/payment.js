const Razorpay = require("razorpay");

const {instance}=require("../config/razorpay");
const User=require("../models/User");
const course=require("../models/courses");
const mailsender=require("../Utills/mailsender");
const courseEnrollment=require("../mails/templates/courseEnrollmentEmail");
const { findByIdAndUpdate } = require("../models/Otp");


//capture payment and initiate the order
exports.CapturePayment=async(req,res)=>{

    try{
       const{course_Id}=req.body;
       const userId=req.user.id;

       if(!course_Id || !userId){
        return res.status(402).json({
            success:false,
            message:"course id or user id is missing"
        });
       }

   try{
                 const userDetails=await User.findById(userId);
            if(!userDetails){
                return res.status(402).json({
                    success:false,
                    message:"user is not found"
                });
            }


                //verfy that user does not buy courese again

                const uid=new mongoose.Types.ObjectId(userId);
                if(course.StudentsEnrolled.includes(uid)){
                    return res.status(402).json({
                        success:false,
                        message:"user is already enrolled in this course"
                    });
                }

   }



                catch(err){
                    console.log(err);
                    return res.status(402).json({
                        success:false,
                        message:"error while finding the user"
                    });
                }



            

            //create order
            const amount=course.price;
            const currency="INR";
            const options={
                amount:amount*100,
                currency:currency,
                receipt:Math.random(Date.now()).toString(),
                notes:{
                    courseId:course_Id,
                    userId:userId

                },


            };


            try{
                //initiate the payment using razorpay instance
                const paymentResponse=await instance.orders.create(options);
                console.log("payment response is here",paymentResponse);
                return res.status(200).json({
                    success:true,
                    message:"payment initiated successfully",
                    paymentResponse,
                    courseNmame:course.courseName,
                    courseDescription:course.courseDescription,
                    thumbnail:course.thumbnail,
                    orderId:paymentResponse.id,
                    currency:paymentResponse.currency,
                    amount:paymentResponse.amount
                });


            }

            catch(err){
                console.log(err);
                return res.status(402).json({
                    success:false,
                    message:"error while initiating the payment"
                });



            }

            }








    

    catch(err){
 
        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while capturing the payment"
        });


    }




}



exports.verifyPayment=async(req,res)=>{

try{

    //featch the data from the request body
    const webhookSecreat="12345";
        // const{razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body;
        const signature=req.headers["x-razorpay-signature"];

        const shasum=crypto.createHmac("ShA256",webhookSecreat);

        shasum.upadate(JSON.stringify(req.body));

        const digest=shasum.digest("hex");
        if(signature===digest){
            console.log("payment is authorized");
        

        const {courseId,userId}=req.body.payload.payment.entity.notes;

        try{
            // full fill the action find the course and erroled in it

            const enrolledCourse=await course.findByAndUpdate(
                {_id:courseId},
                {
                    $push:{StudentsEnrolled:userId}
                },
                {new:true}
            );
            if(!enrolledCourse){
                return res.status(402).json({
                    sucess:false,
                    message:"course not found"
                })
                console.log(enrolledCourse)

            }
                const enrolledstudent=await User.findByIdAndUpdate(
                    {_id:userId},
                    {$push:{courses:courseId}},
                    {new:true}
                )


                //send mail

                 const emailResponse=await mailsender(
                    enrolledstudent.email,
                    "congratulation you bought course succesfully"

               );
                return res.status(200).json({
                    sucess:true,
                    message:"course buy suceesfully"
                })
                 
            


        }

        catch(err){

             return res.status(402).json({
                    sucess:false,
                    message:"error durig the buying of the course"
                })

        }

    }

    else {
            return res.status(402).json({
                    sucess:false,
                    message:"error durig the buying of the course"
                })

        }

         
 
    }
         





        







catch(err){
        return res.status(402).json({
                    sucess:false,
                    message:"error durig the buying of the course"
                })

        }

}

         






