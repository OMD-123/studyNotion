const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  

    FirstName:{
        type:String,
        required:true,
        trim:true


    },

    LastName:{
        type:String,
        required:true,  
        trim:true
    },

    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },

    password:{
        type:String,
        required:true,
    },

    accountType:{
        type:String,
        enum:["Admin","User","Instructor"],
        required:true,

    },
    confirmpassword:{
        type:String,
        require:true

    },

    additionalDetails:{
        type:mongoose.Schema.Types.ObjectId,
        // required:true,
        ref:"profile"

    },

    courses:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Course'
        }
    ],

    image:{
        type:String,
        required:true,

    },
    token:{
        type:String
    },
    resetpassExpires:{
        type:Date
    },

    CourseProgress:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'CourseProgress'

        }
    ],











})
module.exports = mongoose.model("User", userSchema)