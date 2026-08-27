const mongoose = require('mongoose');

require('dotenv').config();


const profileSchema = new mongoose.Schema({

    gender: {
        type: String,
    },
    DOB: {
        type: Date,
    },

    about: {
        type: String,
        trim: true,
    },
    contactNumber: {
        type: Number,
        trim: true,
    }

});

module.exports = mongoose.models.profile || mongoose.model("profile", profileSchema);