import React from 'react'
import events from '../../utils/eventsData';
import { useNavigate } from 'react-router-dom';

const EventsList = ({searchTerm, selectedCategory}) => {

    const navigate=useNavigate();
   

    const filteredEvents=events.filter((event)=>{
        const matchesSearch=event.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory=selectedCategory === "All Events" || selectedCategory== "All" || event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
  return (
    <section className='bg-[#FAF8F3] py-16'>

        <div className='max-w-7xl mx-auto px-6'>
            <div className='mb-10'>
                <p className='text-gray-500'>Showing {filteredEvents.length} events</p>
            </div>
            {filteredEvents.length === 0 ? (
                
                <div className='text-center py-16'>
                    <h2 className='text-2xl font-bold text-gray-800'>No Events Found</h2>
                    <p className='text-gray-500 mt-2'>Try Search with a different name or category</p>
                </div>
            ):(
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
               {     
                filteredEvents.map((event)=>(
                    <div key={event.id} className='bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow'>
                        <div className='w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl mb-6'>{event.icon}</div>
                        <h3 className='text-xl font-bold text-gray-900'>{event.title}</h3>

                        <p className='text-sm text-amber-600 font-semibold mt-2'>{event.category}</p>

                        <div className='space-y-3 mt-5'>
                            <p className='text-gray-600 text-sm'>{event.date}</p>
                            <p className='text-gray-600 text-sm'>{event.time}</p>
                            <p className='text-gray-600 text-sm'>{event.location}</p>
                        </div>

                        <button onClick={()=> navigate(`/events/${event.id}`)} className='mt-7 w-full bg-amber-50 text-amber-600 py-3 rounded-xl font-semibold hover:bg-amber-100 transition-colors'>View Details </button>

                    </div>
                ))}
            
        </div>
            )}
            </div>
      
    </section>
  )
}

export default EventsList;