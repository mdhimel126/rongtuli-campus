import React from 'react'

const CoreValues = () => {

    const values=[
        {
            icon:"",
            title:"Connection",
            description:"Bringing students and clubs closer to build a strong campus community"
        },
        {
            icon:"",
            title:"Creativity",
            description:"Encouraging students to express their talents, ideas and creativity."
        },
        {
            icon:"",
            title:"Collaboration",
            description:"Creating opportunities for students to work together and share ideas."
        },
        {
            icon:"",
            title:"Growth",
            description:"Helping students develop their skills through activities and experiences."
        }
        
    ];
  return (
    <section className='bg-white py-20'>
       <div className='max-w-7xl mx-auto px-6'>
        <div className='text-center mb-12'>
            <p className='text-amber-600 font-semibold mb-3'>What We believe In</p>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Our Core Values</h2>
            <p className='text-gray-600 mt-4 max-w-2xl mx-auto'>These values guide everything we don at Rongtuli and shape the community we want to build</p>
        </div>


        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {
                values.map((value)=>(
                    <div key={value.title} className='bg-[#FAF8F3] rounded-2xl p-7 text-center hover:shadow-lg transition-shadow'>
                        <div className='text-5xl mb-5'>
                            {value.icon}
                        </div>  
                        <h3 className='text-xl font-bold text-gray-900'>
                            {value.title}
                        </h3>
                        <p className='text-gray-600 mb-3 leading-relaxed'>
                            {value.description}
                        </p>  

                    </div>        
                ))
            }
        </div>
       </div>
    </section>
  )
}

export default CoreValues;