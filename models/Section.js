const mongoose=require('mongoose');
require('dotenv').config();

const sectionSchema=new mongoose.Schema({
    sectionTitle:{
        type:String,
        trim:true
    },

    courseID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Courses',
        required:true
    },

    subSection:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Subsection',
            required:true
        }
    ]



})


module.exports = mongoose.model("Section", sectionSchema)