import Membership from "../models/Membership.js";
import EventRegistration from "../models/EventRegistration.js";

export const getStudentDashboard= async(req,res)=>{

    try{
        const joinedClubs= await Membership.find({
            student:req.user._id,
            status:"approved"
        })
        .populate("club", "name category icon logo")
        .sort({createdAt:-1});

        const registrations =await EventRegistration.find({
            student:req.user._id,
            status:"registered"
        })
        .populate({
            path:"event",
            populate:{
                path:"club",
                select:"name category"
            }
        })
        .sort({createdAt:-1});

        const registeredEvents= registrations.filter(
            (registration)=> registration.event !==null 
        );

        const upcomingEvents= registeredEvents.filter(
            (registration)=>
                new Date(registration.event.date) >= new Date()
        );


        return res.status(200).json({
            success:true,
            message:"Student dashboard data fetched successfully",
            dashboard:{
                student:{
                    id:req.user._id,
                    name:req.user.name,
                    email:req.user.email,
                    avatar:req.user.avatar,
                    department:req.user.department
                },
                statictics:{
                    totalJoinedClubs:joinedClubs.length,
                    totalRegisteredEvents:registeredEvents.length,
                    totalUpcomingEvents:upcomingEvents.length
                },
                joinedClubs,
                registeredEvents,
                upcomingEvents
            }
        });
    }catch(error){
        console.error("Student Dashboard Error:",error);

        return res.status(500).json({
            success:false,
            message:"Failed to fetch student dashboard data"
        });
    }
};