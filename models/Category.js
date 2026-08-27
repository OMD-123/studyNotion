const mongoose = require('mongoose');
    require('dotenv').config();

    const categorySchema = new mongoose.Schema({

        name: {
            type: String,
            trim: true
        },
       description: {
            type: String,
            trim: true
        },

        courses:
       [ {
            type:mongoose.Schema.Types.ObjectId,
            ref:'course'
        }]





    
    });
    module.exports = mongoose.model("Category", categorySchema)
