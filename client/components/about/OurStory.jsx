import React from 'react'

const OurStory = () => {
  return (
    <section className='bg-white py-20'>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center" >

            <div>
                <p className="text-amber-600 font-semibold mb-3">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">University Life Deserves</h2>
                <p className="text-gray-600 mt-6 leading-relaxed">
                    University life is full of opportunities. Students join club,
                    participate is events,
                    develop skills and discover their talents
                </p>
                <p className="text-gray-600 mt-6 leading-relaxed">Rountuli aims to bring everything together is one organized platform , 
                    making it easier for students to explore opportunities attending
                    become part of theird campus community
                </p>
                <p className="text-gray-600 mt-6 leading-relaxed">Rongtuli information about clubs, events and student activity 
                    is often scattered across different platform and social media groups.
                    </p>

            </div>

            <div className="bg-[#FAF8F3] rounded-3xl p-10">

                <div className='text-6xl text-center mb-6'>

                </div>

                <h3 className='text-2xl font-bold text-gray-900 text-center'>One platform for campus Life</h3>
                <p className='text-gray-600 text-center mt-4 leading-relaxed'> Discover clubs, join events, connect with students and showcase your creativity.
                     Ecerything comes together with Rongtuli.</p>
            </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory;