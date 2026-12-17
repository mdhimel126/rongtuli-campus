import Event from "../models/Event.js";
import Club from "../models/Club.js";
import EventRegistration from "../models/EventRegistration.js";

export const createEvent=async(req,res)=>{
    try{
        const{title,description,category,date,time,location,coverImage,clubId}=req.body;

        if(!title || !description || !category || !date || !time || !location ||!clubId ){
            return res.status(400).json({
                success:false,
                message:"All required fields must be provided"
            });
        }

        const club=await Club.findOne({
            _id:clubId,
            status:"approved"
        });

        if(!club){
            return res.status(404).json({
                success:false,
                message:"Club not found"
            });
        }

        if(req.user.role === "clubAdmin"){
            const isClubAdmin= req.user.managedClubs.some(
                (managedClubId)=>managedClubId.toString()=== clubId
            );

            if(!isClubAdmin){
                return res.status(403).json({
                success:false,
                message:"You are not authorized to managed this club"
               });
            }
        }

        const event= await Event.create({
            title,
            description,
            category,
            date,
            time,
            location,
            coverImage,
            club:clubId,
            createdBy:req.user._id
        });

        return res.status(201).json({
                success:true,
                message:"Event created successfully",
                event
            });
    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to create Event",
                error:error.message
            });
    }
};

export const getAllEvents=async(req,res)=>{

    try{
        const events=await Event.find()
        .populate("club", "name category logo")
        .populate("createdBy", "name email")
        .sort({date:1});

        return res.status(200).json({
                success:true,
                count:events.length,
                events
            });
    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to fetch events",
                error:error.message
            });
    }
};


export const getEventById=async(req,res)=>{
    try{

        const event=await Event.findById(req.params.id)
        .populate("club","name category logo")
        .populate("createdBy","name email")

        if(!event){
            return res.status(404).json({
                success:false,
                message:"Event not found"
            });
        }

        return res.status(200).json({
                success:true,
                event
            });
    }catch(error){

        return res.status(500).json({
                success:false,
                message:"Failed to fetch",
                error:error.message
            });
    }
}


export const updateEvent=async(req,res)=>{
    try{

        const event= await Event.findById(req.params.id);

        if(!event){

            return res.status(404).json({
                success:false,
                message:"Event not found",
            });
        }

        if(req.user.role === "clubAdmin"){
            const isClubAdmin=req.user.managedClubs.some(
                (clubId)=> clubId.toString() === event.club.toString()
            );

            if(!isClubAdmin){
                return res.status(403).json({
                success:false,
                message:"You are not authorized to update this event",
            });
            }
        }

        const allowedFields=["title","description","category","date","time","location","coverImage"];

        allowedFields.forEach((field)=>{
            if(req.body[field] !== undefined){
               event[field]= req.body[field];
            }
        });

        await event.save();

        return res.status(200).json({
                success:true,
                message:"Event update successfully",
                event
            });
    }catch(error){

        return res.status(500).json({
                success:false,
                message:"Failed to update event",
                error:error.message
            });
    }
};

export const deleteEvent=async(req,res)=>{
    try{
        const event=await Event.findById(req.params.id);

        if(!event){

            return res.status(404).json({
                success:false,
                message:"Event not found"
            });
        }

        if(req.user.role === "clubAdmin"){
            const isClubAdmin= req.user.managedClubs.some(
                (clubId)=> clubId.toString() === event.club.toString()
            );

            if(!isClubAdmin){

                return res.status(403).json({
                success:false,
                message:"You are not authorized"
            });
            }
        }


        await event.deleteOne();

        return res.status(200).json({
                success:true,
                message:"Event deleted successfully"
            });

    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to delete event",
                error:error.message
            });
    }
}





export const registerForEvent=async(req,res)=>{
    try{
        const {eventId}= req.body;

        if(!eventId){
            return res.status(400).json({
                success:false,
                message:"Event ID is required"
            });
        }

        const event= await Event.findById(eventId);

        if(!event){
            return res.status(404).json({
                success:false,
                message:"Event not found"
            });
        }

        const existingRegistration= await EventRegistration.findOne({
            student:req.user._id,
            event:eventId
        });

        if(existingRegistration){
            return res.status(409).json({
                success:false,
                message:"You have already registered for this event"
            });
        }

        const registration =await EventRegistration.create({
            student:req.user._id,
            event:eventId
        });

        return res.status(201).json({
                success:true,
                message:"Event registration successful",
                registration
                
            });
    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to register for event",
                error:error.message
            });
    }
}


export const getMyEventRegistrations= async(req,res)=>{
    try{
        const registrations= await EventRegistration.find({
            student:req.user._id,
            status:"registered"
        })
        .populate({
            path:"event",
            populate:{
                path:"club",
                select:"name category logo"
            }
        })
        .sort({createdAt:-1});

        return res.status(200).json({
                success:true,
                count:registrations.length,
                registrations
            });

    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to fetch your event registrations",
                error:error.message
            });
    }
};

export const cancelEventRegistration= async(req,res)=>{

    try{
        const {registrationId}= req.params;

        const registration= await EventRegistration.findOne({
            _id:registrationId,
            student:req.user._id,
            status:"registered"
        });

        if(!registration){
            return res.status(404).json({
                success:false,
                message:"Active registration not found"
            });
        }

        registration.status="cancelled";

        await registration.save();


        return res.status(200).json({
                success:true,
                message:"Event registration cancelled successfully",
                registration
            });
    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to calcel event registrations",
                error:error.message
            });
    }
}


export const getEventParticipants= async(req,res)=>{

    try{
        const {eventId}= req.params;

        const event= await Event.findById(eventId);

        if(!event){
            return res.status(404).json({
                success:false,
                message:"Event not found"
            });
        }


        if(req.user.role === "clubAdmin"){
            const isClubAdmin= req.user.managedClubs.some(
                (clubId)=> clubId.toString () === event.club.toString()
            );

            if(!isClubAdmin){
                return res.status(403).json({
                success:false,
                message:"You are not authorized"
            });
            }
        }

        const participants =await EventRegistration.find({
            event:eventId,
            status:"registered"
        })
        .populate("student", "name email department avatar")
        .sort({createdAt:-1});

        return res.status(200).json({
                success:true,
                count:participants.length,
                participants
            });
    }catch(error){
        return res.status(500).json({
                success:false,
                message:"Failed to fetch event participants",
                error:error.message
            });
    }
}