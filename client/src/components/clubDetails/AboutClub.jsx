import React from 'react'

const AboutClub = ({club}) => {
  return (
    <section className='bg-white py-20'>
      
      <div className='max-w-7xl mx-auto px-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            <div className='md:col-span-2'>
                <p className='text-amber-600 font-semibold mb-3'>About the club</p>
                <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>More Than just a club</h2>
                <p className='text-gray-600 mt-6 leading-relaxed'>{club.description}</p>
                <p className='text-gray-600 mt-4 leading-relaxed'>
                    We organized cultural programs , competitions, workshop and different cmapus events. Students get opportunities to develop their confidence, creativity and teamwork skills
                </p>
                <p className='text-gray-600 mt-4 leading-relaxed'>Our goal is to create a friendly environment where everyone can share theird talents.</p>
            </div>

            <div className='bg-[#FAF8F3] rounded-2xl p-7 h-fit'>
                <h3 className='text-xl font-bold text-gray-900 mb-6'>Club Information</h3>
                <div className='space-y-5'>
                    <div>
                        <p className='text-sm text-gray-500'>Category</p>
                        <p className='font-semibold text-gray-900 mt-1'>{club.category}</p>
                    </div>

                    <div>
                        <p className='text-sm text-gray-500'>Club Type</p>
                        <p className='font-semibold text-gray-900 mt-1'>Student organization</p>
                    </div>

                    <div>
                        <p className='text-sm text-gray-500'>University</p>
                        <p className='font-semibold text-gray-900 mt-1'>Sahad bai er University of Bangladesh</p>
                    </div>

                    <div>
                        <p className='text-sm text-gray-500'>Status</p>
                        <p className='font-semibold text-gray-900 mt-1'>Active</p>
                    </div>
                </div>  
            </div>
        </div>
      </div>
    </section>
  )
}

export default AboutClub;