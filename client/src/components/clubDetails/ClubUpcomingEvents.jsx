import React from 'react'

const ClubUpcomingEvents = ({club}) => {
    
  return (
    <section className='bg-[#FAF8F3] py-20'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12'>
                <div className=''>
                    <p className='text-amber-600 font-semibold mb-3'>Join our Activities</p>
                    <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Upcoming Club Events</h2>
                    <p className='text-gray-600 mt-4'>Don't miss our upcoming activities and events</p>
                </div>

                <button className='text-amber-600 font-semibold hover:text-amber-700 transition-colors'>View All Events →</button>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-7'>
                {club.events.map((event)=>(

                <div key={event.id} className='bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow'>
                    <div className='w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl mb-6'>{event.icon}</div>
                    <h3 className='text-xl font-bold text-gray-900'>{event.title}</h3>
                    <div className='space-y-3 mt-5'>
                    <p className='text-gray-600 text-sm'>{event.date}</p>
                    <p className='text-gray-600 text-sm'>{event.time}</p>
                    <p className='text-gray-600 text-sm'>{event.location}</p>
                </div>

                <button className='mt-7 w-full bg-amber-50 text-amber-600 py-3 rounded-xl font-semibold hover:bg-amber-100 transition-colors'>View Event</button>
                </div>
                ))}
            </div>
                
        </div>
      
    </section>
  )
}

export default ClubUpcomingEvents;