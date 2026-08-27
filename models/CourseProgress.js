const mongoose=require('mongoose');

require('dotenv').config();

const courseProgressSchema=new mongoose.Schema({

   CourseId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Course',
            required:true,
    },

    completedVideos:{
        type:mogoose.Schema.Types.ObjectId,
        ref:"Subsection"
    }



});
mongoose.exports=mongoose.model("progress",courseProgressSchema)