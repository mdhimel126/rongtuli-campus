import React from 'react'
import {Link} from "react-router-dom";

import programming_event from "../../src/assets/programming_event.jpg"
import cultural_event from "../../src/assets/cultural_event.jpg"
import photography_event from "../../src/assets/photography_event.jpg"

const UpcomingEvents = () => {
  return (

      <section className='bg-white py-20'>

        <div className='max-w-7xl mx-auto px-6'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>

            <div>
              <p className='text-amber-700 font-semibold mb-2'>What's Happening</p>
              <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Upcoming Campus Events</h2>
              <p className='text-gray-600 mt-3'>Don't miss the exciting activities happening on campus.</p>
            </div>
            <Link to="/events" className='text-blue-600 bg-white w-40 text-center rounded-lg border font-semibold hover:bg-[#f7f9fa]'>Vire All Events →</Link>
          </div>



          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>



            <div className='border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition'>

              <div className='h-48 rounded-xl overflow-hidden'>
                 <img src={programming_event} alt="programming event" className='object-cover h-full w-full' />
              </div>

              <div className='p-6'>
                <span className='text-blue-600 text-sm font-semibold'>TECHNOLOGY</span>
                <h3 className='text-xl font-bold text-gray-900 mt-2'>Programming Contest</h3>
                <p className='text-gray-500 text-sm mt-3'>📅 Date: Coming Soon</p>
                <p className='text-gray-500 text-sm mt-2'>📍 University Campus</p>
                <Link to="/events" className='inline-block mt-5 text-blue-600 font-semibold hover:text-blue-700'>View Details →</Link>

              </div>
            </div>




            <div className='border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition'>

              <div className='h-48 rounded-xl overflow-hidden'>
                <img src={photography_event} alt="photography event" className='object-cover h-full w-full' />
              </div>

              <div className='p-6'>

                <span className='text-blue-600 text-sm font-semibold'>PHOTOGRAPHY</span>
                <h3 className='text-xl font-bold text-gray-900 mt-2'>PHOTOGRAPHY EXHIBITION</h3>
                <p className='text-gray-500 text-sm mt-3'>📅 Date: Coming Soon</p>
                <p className='text-gray-500 text-sm mt-2'>📍 University Campus</p>
                <Link to="/events" className='inline-block mt-5 text-blue-600 font-semibold hover:text-blue-700'>View Details →</Link>

              </div>

            </div>



            <div className='border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition'>

              <div className='h-48 rounded-xl overflow-hidden'>
                <img src={cultural_event} alt="cultural event" className='object-cover h-full w-full' />
              </div>

              <div className='p-6'>
                <span className='text-blue-600 text-sm font-semibold'>CULTURAL</span>
                <h3 className='text-xl font-bold text-gray-900 mt-2'>Cultural Night</h3>
                <p className='text-gray-500 text-sm mt-3'>📅 Date: Coming Soon</p>
                <p className='text-gray-500 text-sm mt-2'>📍 University Campus</p>

                <Link to="/events" className='inline-block mt-5 text-blue-600 font-semibold hover:text-blue-700'> View Details →</Link>
              </div>

            </div>

          </div>
        </div>

      </section>

  )
}

export default UpcomingEvents;