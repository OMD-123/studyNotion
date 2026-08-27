const Course = require("../models/courses");
const Category = require("../models/Category.js");
const User = require("../models/User.js");
const { ImageUploader } = require("../Utills/imageUploader.js");
require("dotenv").config();


        exports.createCourse=async(req,res)=>{
        try{
            //feath the data
            const{Coursetitle,courseDiscription,price,tag,WhatYouWillLearn}=req.body;
            

            //get thubnail
            const thumbnail=req.files.thumbnailimage;

            //validation
            if(!Coursetitle || !courseDiscription ||!price || !tag ||!WhatYouWillLearn){
                return res.status(402).json({
                    success:false,
                    message:"all filds are required"
                });
            }

            //check for instructor

            const userId=req.user.id;
            const instructordetails=await User.findById(userId);
            console.log(instructordetails);


            if(!instructordetails){
                  return res.status(402).json({
                    success:false,
                    message:"instuctor details are not found"
                });

            }

            //check given tag iss valid or not

            const tagDetails=await Category.findById(tag);

            if(!tagDetails){
                  return res.status(402).json({
                    success:false,
                    message:"tag details iss not valid"
                });

            }

            if (!thumbnail) {
                return res.status(402).json({
                    success: false,
                    message: "thumbnail image is required"
                });
            }

            //upload image to claudinaey;
            const thumbnailimage = await ImageUploader(thumbnail, process.env.FOLDER_NAME);

            //create an entry for new course
            const newCourse = await Course.create({
                Coursetitle,
                courseDiscription,
                instructor: instructordetails._id,
                WhatYouWillLearn,
                price,
                tag: tagDetails._id,
                category: tagDetails._id,
                thumbnail: thumbnailimage.secure_url,
            });

            await newCourse.populate("category", "name").execPopulate?.();

            //add the new course to user schema of the instructor

            await  User.findByIdAndUpdate({
                _id:instructordetails._id
            },
                {
                    $push:{
                        courses:newCourse._id,
                    }
                    
                },
                {new:true},

            )

            //updatgin the tagschema
        
            await Category.findByIdAndUpdate(
                { _id: tagDetails._id },
                {
                    $push: {
                        courses: newCourse._id
                    }
                },
                { new: true }
            );

        return res.status(200).json({
            success:true,
            message:"enrty created succesfully",
            newCourse:newCourse

        })










        }


        catch(err){

            console.log(err)
            
        return res.status(200).json({
            success:false,
            message:"errr while creating the entry"
        })


        }

        }

        //getall courses

        exports.getAllCourses = async (req,res) => {
            try {
                const allcourses = await Course.find({}, {
                    Coursetitle: true,
                    price: true,
                    courseDiscription: true,
                    thumbnail: true,
                    instructor: true,
                    ratingandReviews: true,
                    tag: true,
                    category: true,
                    StudentsEnrolled: true,
                    courseContent: true,
                })
                .populate("instructor", "FirstName LastName email image")
                .populate({
                    path: "courseContent",
                    populate: { path: "subSection" }
                })
                .populate("tag", "name")
                .populate("category", "name")
                .exec();

                return res.status(200).json({
                    success: true,
                    message: "all courses fetched succesfully",
                    allcourses,
                });
            } catch (err) {
                console.log(err);
                return res.status(500).json({
                    success: false,
                    message: "error while fetching courses",
                });
            }
        }
        



        exports.getCourseDetails=async(req,res)=>{


            try{
                const{courseId}=req.body;

                //find the course details
                const coursedetails=await Course.find({
                    _id:courseId
                }).populate({
                    path:"instructor",
                    populate:{
                        path:"additionalDetails"
                    }
                }
            ).populate("category", "name")
            .populate("tag", "name")
            .populate("RatingandReviews")
            .populate({
                path:"courseContent",
                populate:{
                    path:"subSection"
                },

            })
            .exec();

            if(!coursedetails){
                return res.status(400).json({
                    success:false,
                    message:`coursedetails not found with ${courseId}`
                })
            }

             return res.status(200).json({
                 success:true,
                message:"course details featched succesfully",
                data:coursedetails
             })


            }


            catch(err)
                {
                      return res.status(400).json({
                    success:false,
                    message:`coursedetails not found with ${courseId}`
                })



                }      

}

exports.getFullCourseDetails = async(req,res)=>{
    return res.status(501).json({
        success:false,
        message:"getFullCourseDetails not implemented yet"
    });
}

exports.getInstructorCourses = async(req,res)=>{
    return res.status(501).json({
        success:false,
        message:"getInstructorCourses not implemented yet"
    })
}