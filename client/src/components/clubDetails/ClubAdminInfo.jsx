import React from 'react'

const ClubAdminInfo = () => {
  return (
    <section className='bg-white py-20'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-12'>
            <p className='text-amber-600 font-semibold mb-3'></p>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Club Administration</h2>
            <p className='text-gary-600 mt-4 max-w-2xl mx-auto'>Meet the people who help organize activities and manage our club community</p>
        </div>

        <div className='max-w-md mx-auto bg-[#FAF8F3] rounded-3xl p-8 text-center border border-gray-100'>
            <div className='w-24 h-24 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-5xl mb-5'>👨‍💼</div>
            <h3 className='text-2xl font-bold text-gray-900'>Club Administrator</h3>
            <p className='text-amber-600 font-semibold mt-2'>Club Admin</p>

             <p className='text-gray-600 mt-4 leading-relaxed'>Responsible for managing club activities, organizing events and supporting club members</p>

             <div className='border-t border-gray-200 mt-6 pt-5'>
                <p className='text-sm text-gray-500'>Department</p>
                <p className='font-semibold text-gray-900 mt-1'>Cultural Club Administration</p>
             </div>
        </div>
      </div>
    </section>
  )
}

export default ClubAdminInfo;