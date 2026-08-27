const Course = require('../models/courses');
const Section = require('../models/Section');
const Subsection = require('../models/Subsection');

exports.createSection = async (req, res) => {
    try {
    const {sectionTitle,courseID}= req.body;

    if(!sectionTitle || !courseID){
        return res.status(402).json({
            success:false,
            message:"all filds are required"
        });
    }

const sectiondetails = await Section.create({
    sectionTitle: sectionTitle,
    courseID: courseID,
});


//updating the course with the section details
await Course.findByIdAndUpdate(courseID, {
    $addToSet:{ courseContent: sectiondetails._id }
}, { new:true, runValidators:true });

const updatedCourse = await Course.findById(courseID)
    .populate('instructor')
    .populate('category', 'name')
    .populate('tag', 'name')
    .populate({
        path: 'courseContent',
        populate: {
            path: 'subSection'
        }
    })
    .exec();

        res.status(200).json({
            success: true,
            message: "section created succesfully",
            updatedCourse,
        });
    } catch (err) {
        console.log(err);
        return res.status(402).json({
            success: false,
            message: "error while creating the section",
        });
    }
}

exports.UpdateSection=async(req,res)=>{

  try{

    const{sectionTitle,sectionID}=req.body;

    if(!sectionTitle || !sectionID){
        return res.status(402).json({
            success:false,
            message:"all fields are required"
        });
    }

    const updateSection = await Section.findByIdAndUpdate(sectionID, {
        sectionTitle: sectionTitle,
        
     

    },  { new:true,})
    return res.status(200).json({
        success:true,
        message:"section updated succesfully",
        updateSection
    });



  }

  catch(err){
     console.log(err);
    return res.status(402).json({
        success:false,
        message:"error while creating the section"
    })

  }

}


exports.deleteSection=async(req,res)=>{

    try{
        const {sectionID}=req.body;

        if(!sectionID){
            return res.status(400).json({ success:false, message: "sectionID is required" });
        }

        // find the section
        const section = await Section.findById(sectionID);
        if(!section){
            return res.status(404).json({ success:false, message: "section not found" });
        }

        // delete all subsections that belong to this section
        await Subsection.deleteMany({ sectionID: sectionID });

        // remove the section reference from the parent course
        const updatedCourse = await Course.findByIdAndUpdate(
            section.courseID,
            { $pull: { courseContent: sectionID } },
            { new: true }
        ).populate('instructor')
         .populate('category', 'name')
         .populate('tag', 'name')
         .populate({
             path: 'courseContent',
             populate: { path: 'subSection' }
         })
         .exec();

        // delete the section itself
        const sectionDetails = await Section.findByIdAndDelete(sectionID);

        return res.status(200).json({
            success:true,
            message:"section deleted successfully",
            sectionDetails,
            updatedCourse
        });

    }


    catch(err){
        console.log(err);
        return res.status(500).json({

            success:false,
            message:"error while deleting the section",
            error: err.message
        });



    }


}