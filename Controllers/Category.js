const Category=require("../models/Category");
const  user=require("../models/User")

exports.createCategory=async(req,res)=>{


    try{
        const{name,description}=req.body;

        if(!name || !description){
             return res.status(400).json({
            success:false,
            message:"enter you valid tag",
           
        });
         console.log(name)

        }

        const category= await Category.create({
            name:name,
            description:description

        });
        console.log(category )

          return res.status(200).json({
            success:true,
            message:"categories created succesfully!"
        });


 


    }


    catch(err){
        console.log("error is here:" ,err);
        return res.status(403).json({
            success:false,
            message:"error during creating the tags"
        });

    }
}

// get all categories
exports.showAllCategories=async(req,res)=>{
    try{
        const categories = await Category.find({});
        return res.status(200).json({
            success:true,
            message:"categories fetched successfully",
            categories
        });
    }
    catch(err){
        console.log("showAllCategories error:", err);
        return res.status(500).json({
            success:false,
            message:"error fetching categories"
        });
    }
}

//get the all categories

exports.categoryPageDetails=async(req,res)=>{
    try{
        const {categoryId}=req.params;
     const selectedCategory=await Category.findById(categoryId).populate("courses");


     if(!selectedCategory){
        return res.status(400).json({
            success:false,
            message:"cnat find the categories"
        });
     }

     if(selectedCategory.courses.length===0){
        return res.status(400).json({
            success:false,
            message:"no courses found in this category"
        });
     }
     const selectedCourses=selectedCategory.courses;
     
     
        //get the corses for the all categories

        const categoriesExpectSelected=await Category.find({_id:{$ne:categoryId}}).populate("courses");
        let differentCategoryCourses=[];
        for(const category of categoriesExpectSelected){
            differentCategoryCourses.push(...category.courses);
        }

     //get top selling courses acress all categories
        const allcategories=await Category.find().populate("courses");
        const allcorses=allcategories.map((category)=>category.courses).flat();
      const  mostSellingCourses=allcorses.sort((a,b)=>b.sold-a.sold).slice(0,10);

        return res.status(200).json({
            success:true,
            selectedCategory:selectedCategory,
            differentCategoryCourses:differentCategoryCourses,
            mostSellingCourses:mostSellingCourses
        });

    }


    catch(err){
        res.status(400).json({
              success:false,
            message:"cnat find the categories"
        });




    }
}



