import React from 'react'
import {Link} from "react-router-dom";


const CreativeShowcase = () => {
  return (
      <section className='bg-white py-20'>
      
              <div className='max-w-7xl mx-auto px-6'>
                <div className='text-center max-w-2xl mx-auto mb-12'>
      
                  <p className='text-amber-600 font-semibold mb-3'>Student creativity</p>
                  <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Explore Creatve Works</h2>
                  <p className='text-gray-600 mt-4'>Discover amazing creations, talents and ideas shared by students in our community</p>
      
                </div>
      
      
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                  
                  <div className='rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition'>
      
                  <div className='h-56 bg-purple-100 flex items-center justify-center text-7xl'></div>
      
                  <div className='p-5'>
      
                    <span className='text-blue-600 text-sm font-semibold'>PHOTOGRAPHY</span>
                    <h3 className='text-xl font-bold text-gray-900 mt-2'>Moments of Campus Life</h3>
                    <p className='text-gray-500 text-sm mt-3'>Shared by Student Creator</p>
                  </div>
      
                  </div>
      
                  <div className='rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition'>
      
                    <div className='h-56 bg-purple-100 flex items-center justify-center text-7xl'></div>
      
                    <div className='p-5'>
                      <span className='text-blue-600 text-sm font-semibold'>Digital Art</span>
                      <h3 className='text-xl font-bold text-gray-900 mt-2'>Colors of Imagination</h3>
                      <p className='text-gray-500 text-sm mt-3'>Shared by Student Creator</p>
                    </div>
      
                  </div>
      
                  <div className='rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition'>
      
                    <div className='h-56 bg-purple-100 flex items-center justify-center text-7xl'></div>
      
                    <div className='p-5'>
                      <span className='text-blue-600 text-sm font-semibold'>Graphic Design</span>
                      <h3 className='text-xl font-bold text-gray-900 mt-2'>Creative Design Showcase</h3>
                      <p className='text-gray-500 text-sm mt-3'>Shared by Student Creator</p>
                    </div>
      
                  </div>
      
                </div>
      
      
                <div className='text-center mt-10'>
      
                  <Link to="/register" className='inline-block border border-purple-600 text-purple-600 px-7 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition'>Share Your Creativity</Link>
                    
                </div>
                
              </div>
      
            </section>
  )
}

export default CreativeShowcase;