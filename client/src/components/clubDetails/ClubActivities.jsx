import React from 'react'

const ClubActivities = ({club}) => {

  return (
    <section className='bg-[#FAF8F3] py-20'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-12'>
            <p className='text-amber-600 font-semibold mb-3'>What we do</p>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Our Club Activities</h2>
            <p className='text-gray-600 mt-4 max-w-2xl mx-auto'>Discover different activities and find opportunities to explore your interests and talents</p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>

            {club.activities.map((activity)=>(

              <div key={activity.title} className='bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow'>
                
                <div className='w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl mb-5'>{activity.icon}</div>
                <h3 className='text-xl font-bold text-gray-900'>{activity.title}</h3>
                <p className='text-gray-600 mt-3 leading-relaxed'>{activity.description}</p>
              </div>
              ))}
        </div>
      </div>
    </section>
  )
}

export default ClubActivities;