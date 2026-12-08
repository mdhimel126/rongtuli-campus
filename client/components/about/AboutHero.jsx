import React from 'react'

const AboutHero = () => {
  return (
    <section className='bg-[#FAF8F3] py-20' >

        <div className='max-w-7xl mx-auto px-6 text-center'>

            <p className='text-amber-600 font-semibold mb-4'>Get To Know Us</p>
            <h1 className='text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto'>Bringing Campus Life Together</h1>
            <p className='text-gray-600 text-lg mt-6 max-w-2xl mx-auto leading-relaxed'>
                Rongtuli is a campus community paltform that connects students, clubs and events in one place. We make university life more connected , creative and meaningful
            </p>

            <div className='mt-10 flex justify-center gap-4 flex-wrap'>
                <div className='bg-white border border-gray-100 rounded-2xl px-7 py-5'>
                    <p className='text03xl font-bold text-orange-600'>Connect</p>
                    <p className='text-gray-500 text-sm mt-1'>With your Commity</p>
                </div>

                <div className='bg-white border border-gray-100 rounded-2xl px-7 py-5'>
                     <p className='text03xl font-bold text-orange-600'>Explore</p>
                    <p className='text-gray-500 text-sm mt-1'>Clubs & Events</p>
                </div>

                <div className='bg-white border border-gray-100 rounded-2xl px-7 py-5'>
                     <p className='text03xl font-bold text-orange-600'>Create</p>
                    <p className='text-gray-500 text-sm mt-1'>Share Your talent</p>
                </div>
            </div>

        </div>

    </section>
  )
}

export default AboutHero;