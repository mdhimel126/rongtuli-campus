import React from 'react'
import {Link} from "react-router-dom";

import computer from "../../src/assets/computer.jpg"
import cultural from "../../src/assets/cultural.jpg"
import Photography from "../../src/assets/Photography.jpg"

const FeaturedClubs = () => {
  return (

       <section className='max-w-7xl mx-auto px-6 py-16'>

        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>

          <div>
            <p className='text-amber-700 font-semibold mb-2'>Find Your People</p>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Explore Campus Clubs</h2>
            <p className='text-gray-600 mt-3'>Discover communities that match your interests and passions</p>
          </div>
          <Link to="/clubs" className='text-blue-600 bg-white w-40 text-center rounded-lg border font-semibold hover:bg-[#f7f9fa]'>View All Clubs →</Link>
          
        </div>


        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>

          <div className='bg-white rounded-3xl p-7 border border-gray-200 shadow-md hover:shadow-lg transition'>
            <div className='w-80 h-50 rounded-xl overflow-hidden'> 
              <img src={computer} alt="Programming Club" className='w-full h-full object-cover' />
            </div>
            <h3 className='text-xl font-bold text-gray-900 mt-5'>Programming club </h3>
            <p className='text-gray-600 mt-3 leading-relaxed'>Learn programming, solve problems and build amazing projects together</p>
            <Link to="/clubs" className='inline-block text-blue-600 font-semibold mt-5 hover:text-blue-700'>Explore Club →</Link>
          </div>



          <div className='bg-white rounded-3xl p-7 border border-gray-200 shadow-md hover:shadow-lg transition'>

            <div className='w-80 h-50 rounded-xl overflow-hidden'>
               <img src={Photography} alt="Photography Club" className='w-full h-full object-cover' />
            </div>
            <h3 className='text-xl font-bold text-gray-900 mt-5'>Photography club</h3>
            <p className='text-gray-600 mt-3 leading-relaxed'>Capture beautifyl moments, improve your skills and share your creativity.</p>
            <Link to="/clubs" className='inline-block text-blue-600 font-semibold mt-5 hover:text-blue-700'>Explore Club →</Link>
          </div>


          <div className='bg-white rounded-3xl p-7 border border-gray-200 shadow-md hover:shadow-lg transition'>

            <div className='w-80 h-50 rounded-xl overflow-hidden'>
              <img src={cultural} alt="Cultural Club" className='w-full h-full object-cover'/>
            </div>
            <h3 className='text-xl font-bold text-gray-900 mt-5'>Cultural Club</h3>
            <p className='text-gray-600 mt-3 leading-relaxed'>Celebrate culture, participate in performances and express your telent.</p>
            <Link to="/clubs" className='inline-block text-blue-600 font-semibold mt-5 hover:text-blue-700'>Explore Club →</Link>

          </div>
        </div>

      </section>
 
  )
}

export default FeaturedClubs;