import React from 'react'
import {Link} from "react-router-dom";

const StudentCommunity = () => {
  return (

      <section className='bg-[#FAF8F3] py-20'>
      
              <div className='max-w-7xl mx-auto px-6'>
      
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
      
                  <div>
                    <p className='text-amber-700 font-semibold mb-3'>More than just a Platform</p>
                    <h2 className='text3xl md:text-4xl font-bold text-gray-900 leading-tight bg-gradient-to-r from-purple-800 via-purple-600  to-pink-700 bg-clip-text text-transparent'>A Campus Community That Connects Everyone</h2>
                    <p className='text-gray-600 mt-5 leading-relaxed'>University life is more than attending classes.It is about making friends,discovering interests, learning new skills and creating unforgettable memories.</p>
                    <p className='text-gray-600 mt-4 leading-relaxed'>Rongtuli brings students, clubs and campus activities together in one place. Find your community and make your university life more meaningful.</p>
                    <Link to="/register" className='inline-block mt-7 bg-purple-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-purple-700 transition'>Become a Member</Link>
      
                  </div>
      
      
                  <div className='grid grid-cols-2 gap-4'>
      
                    <div className='bg-gray-300 rounded-4xl p-7 text-center'>
                      <h3 className='text-lg font-bold text-gray-800 mt-4'>Connect</h3>
                      <p className='text-gray-600 text-sm mt-2'>Meet students with similar interests.</p>
                    </div>
      
                    <div className='bg-gray-300 rounded-4xl p-7 text-center'>
                      <h3 className='text-lg font-bold text-gray-800 mt-4'>Grow</h3>
                      <p className='text-gray-600 text-sm mt-2'>Learn skills and discover opportunities</p>
      
                    </div>
      
                    <div className='bg-gray-300 rounded-4xl p-7 text-center'>
                      <h3 className='text-lg font-bold text-gray-800 mt-4'>Create</h3>
                      <p className='text-gray-600 text-sm mt-2'>Share your ideas and creativity.</p>
      
                    </div>
      
                    <div className='bg-gray-300 rounded-4xl p-7 text-center'>
                      <h3 className='text-lg font-bold text-gray-800 mt-4'>Achieve</h3>
                      <p className='text-gray-600 text-sm mt-2'>Celebrate your skills and achievements.</p>
      
                    </div>
      
      
                  </div>
                </div>
      
              </div>
      
            </section>
 
  )
}

export default StudentCommunity;