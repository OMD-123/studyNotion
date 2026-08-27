const mongoose=require('mongoose');
require('dotenv').config();

exports.connectDb=()=>{

    const uri = process.env.DB_URL || process.env.MONGO_URL || process.env.MONGO_URI || process.env.MONGO;

    if (!uri) {
        console.warn('DB_URL/MONGO_URL not set; skipping database connection (running in debug mode)');
        return;
    }

    mongoose.connect(uri)
        .then(()=>{
            console.log('Database connected successfully');
        })
        .catch((err)=>{
            console.error('Error connecting to database:', err);
        });

    
}
