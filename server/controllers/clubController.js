import Club from "../models/Club.js";

export const createClub=async(req,res)=>{
    try{
        const{name,category,description,shortDescription,icon,logo,coverImage,activities}=req.body;


        if(!name || !category || !description){
            return res.status(400).json({
                success:false,
                message:"Name, category and description are required"
            });
        }

        const existingClub=await Club.findOne({
            name: name.trim()
        });

        if(existingClub){
            return res.status(409).json({
                success:false,
                message:"A club with this name already exists"
            });
        }

        const club= await Club.create({
            name,
            category,
            description,
            shortDescription,
            icon,
            logo,
            coverImage,
            activities,
            createdBy:req.user._id
        });

        return res.status(201).json({
            success:true,
            message:"Club created successfully",
        });
    }catch(error){
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"A club with this name already exists"
            });
        }

        return res.status(500).json({
            success:false,
            message:"Failed to create club",
            error:error.message
        });
    }
};

export const getAllClubs=async(req,res)=>{
    try{

        const clubs=await Club.find({status:"approved"})
        .populate("createdBy","name email")
        .sort({createdAt:-1});

        return res.status(200).json({
            success:true,
            count:clubs.length,
            clubs
        });

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to fetch clubs",
            error:error.message
        });

    }
}

export const getClubById=async(req,res)=>{
    try{
       
        const {id}= req.params;

        const club=await Club.findOne({
            _id:id,
            status:"approved"
        }).populate("createdBy","name email");

        if(!club){
            return res.status(404).json({
                success:false,
                message:"Club not found"
            });
        }

        return res.status(200).json({
            success:true,
            club
        });
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Failed to fetch club",
            error:error.message
        });
    }
};


export const updateClub=async(req,res)=>{

    try{
        const {id}=req.params;

        const {name,category,description,shortDescription,icon,logo,coverImage,activities}=req.body;

        const club=await Club.findById(id);

        if(!club){
            return res.status(404).json({
                success:false,
                message:"Club not found"
            });
        }

        if(name){
            club.name=name;
        }
        if(category){
            club.category=category;
        } 
        if(description){
            club.description=description;
        }
        if(shortDescription !== undefined){
            club.shortDescription=shortDescription;
        }
        if(icon !== undefined){
            club.icon=icon;
        }
        if(logo !== undefined){
            club.logo=logo;
        }
        if(coverImage !== undefined){
            club.coverImage=coverImage;
        }
        if(activities !== undefined){
            club.activities=activities;
        }

        await club.save();

        return res.status(200).json({
            success:true,
            messsage:"Club updated successfully",
            club
        });

    }catch(error){

        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"Club name already exists"
            });
        }

        return res.status(500).json({
            success:false,
            message:"Failed to update club",
            error:error.message
        });

    }

};


export const deleteClub= async(req,res)=>{
      
    try{
        const {id}= req.params;

        const club= await Club.findById(id);

        if(!club){
            return res.status(404).json({
                success:false,
                message:"Club not found"
            });
        }

        await Club.findByIdAndDelete(id);

        return res.status(200).json({
            success:true,
            message:"Club deleted Successfully"
        });

    }catch(error){

        return res.status(500).json({
            success:false,
            message:"Failed to delete Club",
            error:error.message
        });

    }
};