import React from "react";
import {useParams, Link} from "react-router-dom";
import events from "../../utils/eventsData";


const EventDetails = () => {

    const {id}=useParams();
    const event =events.find((item)=>item.id === Number(id));

    if(!event){
        return(
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-3xl font-bold text-gray-800">Event Not found</h2>
                <p className="text-gray-500 mt-3">Sorry , the event you are looing for does not exist</p>
                <Link to="/events" className="mt-6 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition">Explore Events</Link>
            </div>
        )
    }
  return (
    <div className="bg-[#FAF8F3] min-h-screen py-16 px-6">
        <div className="max-w-5xl mx-auto">
            <Link to="/events" className="text-amber-700 font-semibold hover:text-amber-700">← Back to Events</Link>
            <div className="bg-white rounded-2xl shadow-sm p-8 mt-8">
                <div className="text-6xl mb-6">{event.icon}</div>
                <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold">{event.category}</span>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-6">{event.title}</h1>
                <p className="text-gray-600 leading-relaxed mt-5">{event.description}</p>
                <div className="grid md:grid-cols-2 gap-6 mt-10">
                    <div className="bg-[#FAF8F3] p-5 rounded-xl">
                        <h3 className="font-semibold text-gray-800">Event Date</h3>
                        <p className="text-gray-600 mt-2">{event.date}</p>
                    </div>

                    <div className="bg-[#FAF8F3] p-5 rounded-xl">
                        <h3 className="font-semibold text-gray-800">Event Time</h3>
                        <p className="text-gray-600 mt-2">{event.time}</p>
                    </div>

                    <div className="bg-[#FAF8F3] p-5 rounded-xl">
                        <h3 className="font-semibold text-gray-800">Event Location</h3>
                        <p className="text-gray-600 mt-2">{event.location}</p>
                    </div>
                </div>
                <div className="mt-10 border-t border-gray-200 pt-8">
                    <h2 className="text-2xl font-bold text-gray-800">Interested in this Event?</h2>
                    <p className="text-gray-600 mt-2">Join this event and become part of the campus experience</p>
                    <button className="mt-6 bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition">Register for event</button>

                </div>
            </div>
        </div>
      
    </div>
  )
}

export default EventDetails;