const mongoose=require('mongoose');

require('dotenv').config();

const courseSchema=new mongoose.Schema({
   
    Coursetitle:{
        type:String,
        trim:true
    },

    courseDiscription:{
        type:String,
        trim:true
    },

    courseContent:[

    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Section',
        trim:true

    }
    ],

    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        trim:true
    }, 

    RatingandReviews:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Rating&Review',
        trim:true
    }
    ],

    price:{
        type:Number,
        trim:true

    },
    tag:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Category',
        trim:true
    },

    StudentsEnrolled:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
        }
    ],
        WhatYouWillLearn:{
            type:String,
            trim:true
        },
        thumbnail:{
            type:String,
            trim:true
        },
        category:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Category',
            trim:true
        },
        status:{
            type:String,
            enum:["Draft","Published"],
            default:"Draft"

        },
        intruction:{
        type:String,
        trim:true
        }
    







})

module.exports = mongoose.models.Courses || mongoose.model("Courses", courseSchema);