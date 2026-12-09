import React from 'react'

const MissionVision = () => {
  return (
    <secction className="bg-[#FAF8F3] py-20">

       <div  className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-12'>
            <p className='text-amber-600 font-semibold mb-3'>What Drives Us</p>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Our Mission & Vision</h2>
            <p className='text-gray-600 mt-4 max-w-2xl mx-auto'>We want to make university life more connected, Active and meaningful for every student</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            <div className='bg-[#FAF8F3] rounded-3xl p-10 border border-gray-100'>
                <div className='text-4xl mb-5'>🎯</div>
                    <h3 className='text-2xl font-bold text-gray-900'>Our Mission</h3>
                    <p className='text-gray-600 mt-4 leading-relaxed'>Our mission is to bring university clubs, events and student activities together in one platform. We want to help students discover opportunities, develop skills and participate in campus life easily</p>
                </div>

                <div className='bg-[#FAF8F3] rounded-3xl p-10 border border-gray-100'>
                    <div className='text-4xl mb-5'>🌟</div>
                        <h3 className='text-2xl font-bold text-gray-900'>Our Vision</h3>
                        <p className='text-gray-600 mt-4 leading-relaxed'>Our vision is to build a connected and creative campus community where every student gets the opportunities to share ideas, showcase talents and grow together</p>
            </div>
        </div>
       </div>
    </secction>
  )
}

export default MissionVision;