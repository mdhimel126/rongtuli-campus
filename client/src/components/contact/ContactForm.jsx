import React, { useState } from 'react'

const ContactForm = () => {
    const [formData,setFormData]=useState({name:"", email:"",subject:"",message:""});

    const handleChange=(e)=>{
      setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit=(e)=>{
      e.preventDefault();
      alert("Your message has been submitted")

      setFormData({
        name:"",
        email:"",
        subject:"",
        message:""
      });
    };
  return (
    <section className='py-16 px-6 bg-[#FAF8F3]'>
      
      <div className='max-w-3xl mx-auto'>
        <div className='text-center mb-10'>
          <h2 className='tet-3xl font-bold text-gray-800'>Send Us a Message</h2>
          <p className='text-gray-500 mt-3'>Fill out the form below and let us know how er can help</p>
        </div>

        <form onSubmit={handleSubmit} className='bg-white p-8 rounded-2xl shadow-sm space-y-6'>
          <div>
            <label className='block text-gray-700 font-medium mb-2'>Your Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder='Enter your name' required 
            className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500' />
          </div>

          <div>
            <label className='block text-gray-700 font-medium mb-2'>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder='Enter your email' required 
            className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500' />
          </div>

          <div>
            <label className='block text-gray-700 font-medium mb-2'>Subject</label>
            <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder='Enter message subject' required 
            className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500' />
          </div>

          <div>
            <label className='block text-gray-700 font-medium mb-2'>Your Message</label>
            <textarea  name="name" value={formData.message} onChange={handleChange} placeholder='Write your message' rows="5" required 
            className='w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500 resize-none' />
          </div>
           
           <button type="submit" className='w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition'>Send Message</button>

        </form>

      </div>
    </section>
  )
}

export default ContactForm;