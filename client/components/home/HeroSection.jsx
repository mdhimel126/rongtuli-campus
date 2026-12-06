import React from 'react'
import {Link} from "react-router-dom";
import campusImg from "../../src/assets/campus.jpg"

const HeroSection = () => {
  return (

       <section className="max-w-7xl mx-auto px-6 py-20">

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>

          <div>

            <p className='text-amber-700 font-semibold mb-5'>Campus Life • Creativity • Community</p>

            {/* <h1 className='text-4xl md:text-6xl font-bold leading-tight'>Your Campus,Your Community</h1> */}

            <h1 className='text-4xl md:text-5xl font-bold text-gray-900 leading-tight bg-gradient-to-r from-purple-800 via-purple-600  to-pink-700 bg-clip-text text-transparent'>Your Campus,Your Community </h1>


            <p className='text-gray-600 text-lg mt-6 leading-relaxed max-w-lg'>
               Discover campus clubs, ecplore exciting events,
               share your creativity and connect with stuents who share your interests
            </p>

            <div className='flex flex-wrap gap-4 mt-8'>

              <Link to="/clubs" className='bg-purple-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-purple-700 transition'>Explore Clubs</Link>

              <Link to="/register" className='border border-gray-300 text-gray-800 px-7 py-3 rounded-full font-semibold hover:bg-gray-100 transition'> Join Community</Link>

            </div>

            <p className='text-gray-500 text-sm mt-8'> One platform. Endless campus possibilities</p>


          </div>

          {/* <div style={{backgroundImage:`url(${campusImg})`}} className='bg-cover bg-center rounded-3xl p-8 min-h-[350px] flex items-center justify-center '> */}

          <div style={{
            backgroundImage:`linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.55)), url(${campusImg})`
            }} className='bg-cover bg-center rounded-3xl p-8 min-h-[350px] flex items-center justify-center '>

            <div className='text-center'>
              {/* <div className='text-7xl mb-5'>🎓</div> */}

              <h2 className='text-2xl font-bold text-white'>Discover Your campus Life</h2>

              <p className='text-gray-200 mt-3'> Connect, Create and Celebrate Together</p>

            </div>
          </div>

        </div>

      </section>
  )
}

export default HeroSection;