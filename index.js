const express=require("express");
const app=express();

const userRoutes=require("./Routes/User");
const courseRoutes=require("./Routes/course");
const paymentRouts=require("./Routes/payment");
const profileRoute=require("./Routes/profile");
const contactUsRoute=require("./Routes/contactus");


const database=require("./config/Database");
const cookieParser=require("cookie-parser");
const cors=require("cors");

const{cloudinaryConnect}=require("./config/cloudinary")
const fileUpload=require("express-fileupload")
const dotenv=require("dotenv");

const PORT=process.env.PORT || 4000;


database.connectDb();
app.use(express.json());

app.use(cookieParser());


app.use(
    cors({
        origin:"http://localhost:3000",
        credentials:true
    })

)

    app.use(
        fileUpload({
            useTempFiles:true,
            tempFileDir:"/tmp"
        })
    )


    cloudinaryConnect();


    //routes
    app.use("/api/v1/auth" ,userRoutes)
    app.use("/api/v1/profile" ,profileRoute)
    app.use("/api/v1/course" ,courseRoutes)
    app.use("/api/v1/payment" ,paymentRouts)
    app.use("/api/v1/contact" ,contactUsRoute)


           //
           app.get("/",(req,res)=>{
             return res.json({success:true,
                message:"you server is running"
             })

           });

           app.listen(PORT, ()=>{
            console.log(`app is running at ${PORT}`)
           })