import React from 'react'

const ClubDetailsHero = ({club}) => {
  return (
    <section className='bg-[#FAF8F3] py-20'>

        <div className='max-w-7xl mx-auto px-6'>
            <div className='max-w-3xl'>
                <p className='text-amber-600 font-semibold mb-4'>Explore our community</p>
                <div className='w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center text-5xl mb-6'>{club.icon}</div>
                <h1 className='text-4xl md:text-6xl font-bold text-gray-900 leading-tight'>{club.name}</h1>
                <p className='text-gray-600 text-lg mt-6 leading-relaxed'>{club.description}</p>
                <div className='flex flex-wrap gap-4 mt-8'>
                    <button className='bg-amber-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-amber-700 transition-colors'>Join This Club</button>
                    <button className='border border-gray-300 text-gray-700 px-7 py-3 rounded-full font-semibold hover:bg-white transition-colors'>Explore Events</button>
                </div>
            </div>
        </div>
      
    </section>
  )
}

export default ClubDetailsHero;