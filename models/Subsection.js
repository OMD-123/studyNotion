const mongoose=require('mongoose');

require('dotenv').config();

const SubsectionSchema=new mongoose.Schema({
    sectionID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Section',
        required: true,
    },
    videoTitle:{
        type:String,
        trim:true
    },

    timeDuration:{
        type:String,
        trim:true
    },

    Discription:{
        type:String,
        trim:true
    },

    videoUrl:{
        type:String,
        trim:true
    }
});

module.exports = mongoose.model("Subsection", SubsectionSchema)