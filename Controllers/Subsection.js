const Course = require('../models/courses');
const section = require('../models/Section');
const Subsection = require('../models/Subsection');
const { ImageUploader } = require('../Utills/imageUploader.js');

exports.createSubSection=async(req,res)=>{
    try{
        const {
            sectionID,
            setionID,
            videoTitle,
            timeDuration,
            Discription,
            Description,
        } = req.body;

        const resolvedSectionID = sectionID || setionID;
        const resolvedDescription = Discription || Description || req.body.description;

        // Basic validation (video file is checked separately)
        if(!resolvedSectionID || !videoTitle || !timeDuration || !resolvedDescription){
            return res.status(402).json({
                success:false,
                message:"all fields are required: sectionID, videoTitle, timeDuration, Discription/Description"
            });
        }

        const videofile = req.files && (req.files.videoFile || req.files.videofile || req.files.video);

        if(!videofile){
            return res.status(402).json({
                success:false,
                message:"video file is required (form field name: videoFile)"
            });
        }

        const uploadedvideo = await ImageUploader(videofile, process.env.FOLDER_NAME);

        const subsectiondetails = await Subsection.create({
            sectionID: resolvedSectionID,
            videoTitle: videoTitle,
            timeDuration: timeDuration,
            Discription: resolvedDescription,
            videoUrl: uploadedvideo.secure_url || uploadedvideo.url || uploadedvideo,
        });

        const updatedSubSection = await section.findByIdAndUpdate(resolvedSectionID,{
            $addToSet: { subSection: subsectiondetails._id }
        }, { new:true, runValidators:true }).populate('subSection');

        res.status(200).json({
            success:true,
            message:"subsection created succesfully",
            updatedSubSection
            //  subsectiondetails
        });


}

catch(err){
    console.log(err);
    return res.status(402).json({
        success:false,
        message:"error while creating the subsection"
    });



}




}


exports.updateSubSection=async(req,res)=>{

    try{
        const{sectionID,subsectionID,videoTitle,timeDuration,Discription,videoUrl}=req.body;

        if(!sectionID || !subsectionID || !videoTitle || !timeDuration || !Discription || !videoUrl){
            return res.status(402).json({
                success:false,
                message:"all filds are required"
            });
        }



    


   
        const updatedsubsection=await Subsection.findByIdAndUpdate(subsectionID,{
                videoTitle:videoTitle,
                timeDuration:timeDuration,
                Discription:Discription,

        });
        return res.status(200).json({
            success:true,
            message:"subsection updated succesfully",
            updatedsubsection
        });



    }


     catch(err){
        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while updating the subsection"
        });





}
};

exports.deleteSubSection=async(req,res)=>{


   
    try{
        const{sectionID,subsectionID}=req.body;

        const deletedsubsection=await Subsection.findByIdAndDelete(subsectionID);

        const updatedsection=await section.findByIdAndUpdate(sectionID,{
            $pull:{subSection:subsectionID}
        },{new:true});

        return res.status(200).json({
            success:true,
            message:"subsection deleted succesfully",
            updatedsection
        });

    }

    catch(err){
        console.log(err);
        return res.status(402).json({
            success:false,
            message:"error while deleting the subsection"
        });


    }
}

