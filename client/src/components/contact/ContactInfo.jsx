import React from 'react'

const ContactInfo = () => {
    const contactDetails=[
        {
            id:1,
            icon:"",
            title:"Our Location",
            value:"Sahad's University of Bangladesh",
            description:"Purbachal American City , Rupganj, Nrayamgonj"
        },
        {
            id:2,
            icon:"",
            title:"Email Address",
            value:"support@rongtuli.com",
            description:"Send us your questions anytime"
        },
        {
            id:3,
            icon:"",
            title:"Phone Number",
            value:"+8801745678987",
            description:"We are happy to assist you"
        },
    ]
  return (
    <section className='py-16 px-6 bg-white'>

        <div className='max-w-7xl mx-auto'>
            <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-800'>Contact Information</h2>
            <p className='text-gray-500 mt-3'>Here are the difference ways to rech our team</p>
            </div>

            <div className='grid md:grid-cols-3 gap-8'>
                {contactDetails.map((item)=>(
                    <div key={item.id} className='bg-[#FAF8F3] rounded-2xl p-8 text-center hover:shadow-lg transition'>
                    <div className='text-4xl mb-5'>{item.icon}</div>
                    <h3 className='text-xl font-bold text-gray-800'>{item.title}</h3>
                    <p className='text-amber-700 font-semibold mt-3'>{item.value}</p>
                    <p className='text-gray-500 text-sm mt-3'>{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
         
      
    </section>
  )
}

export default ContactInfo;