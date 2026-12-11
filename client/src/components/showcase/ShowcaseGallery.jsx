import React from 'react'

const ShowcaseGallery = () => {
    const creativeWorks=[
        {
            id:1,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },
        {
            id:2,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },
        {
            id:3,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },
        {
            id:4,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },
        {
            id:5,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },
        {
            id:16,
            title:"Natural Photography",
            category:"Photography",
            student:"Rahim Ahmed",
            icon:"",
            description:"Beautiful moments captured through the camera"
        },

    ]
  return (
    <section className='py-16 px-6 bg-white'>

        <div className='max-w-7xl mx-auto'>
            <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold text-gray-800'>Student Creative Works</h2>
                <p className='text-gray-500 mt-3'>Explore the creative and talent of our stuents</p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {creativeWorks.map((work)=>(
                  <div key={work.id} className='border border-gray-100 rounded-2xl p-6 hover;shadow-lg transition'>
                
                    <div className='h-44 bg-[#FAF8F3] rounded-xl flex items-center justify-center text-6xl'>{work.icon}</div>
                <span className='inline-block mt-5 text-sm font-semibold text-amber-700 bg-amber-100 px-3 py-1 rounded-full'>{work.category}</span>
                <h3 className='text-xl font-bold text-gray-800 mt-4'>{work.title}</h3>
                <p className='text-gray-500 text-sm mt-2'>{work.description}</p>
                <p className='text-gray-700 font-medium mt-5'>{work.student}</p>
                
            </div>
                ))}
          </div>
        </div>
        
      
    </section>
  );
};


export default ShowcaseGallery;