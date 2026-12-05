import React from 'react'
import {Link} from "react-router-dom";
import campusImg from "../../src/assets/campus.jpg"
import computer from "../../src/assets/computer.jpg"
import cultural from "../../src/assets/cultural.jpg"
import Photography from "../../src/assets/Photography.jpg"
import programming_event from "../../src/assets/programming_event.jpg"
import cultural_event from "../../src/assets/cultural_event.jpg"
import photography_event from "../../src/assets/photography_event.jpg"



const Home = () => {
  return (
    <div className="bg-[#FAF8F3]">
      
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


      {/* Club section */}

      <section className='max-w-7xl mx-auto px-6 py-16'>

        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>

          <div>
            <p className='text-amber-700 font-semibold mb-2'>FIND YOUR PEOPLE</p>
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


      {/* event section */}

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
                <Link to="/events" className='inline-block mt-5 text-orange-600 font-semibold hover:text-orange-700'>View Details →</Link>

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
                <Link to="/events" className='inline-block mt-5 text-orange-600 font-semibold hover:text-orange-700'>View Details →</Link>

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

                <Link to="/events" className='inline-block mt-5 text-orange-600 font-semibold hover:text-orange-700'> View Details →</Link>
              </div>

            </div>

          </div>
        </div>

      </section>
    </div>
  );
}

export default Home;