const mongoose = require('mongoose');
require('dotenv').config();

const ratingReviewSchema = new mongoose.Schema({

    CourseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },

    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },


    rating:{
        type:Number,
        required:true,
    },

    review:{
        type:String,
        required:true,
    }

});
module.exports = mongoose.model("RatingAndReview", ratingReviewSchema)