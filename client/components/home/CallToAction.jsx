import React from 'react'
import { Link } from 'react-router-dom';
import {ArrowRight, Users} from 'lucide-react';

const CallToAction = () => {
  return (
    <section className='bg-[#FAF8F3] py-24'>

        <div className='max-w-7xl mx-auto px-6'>
            <div className='bg-neutral-100 border border-gray-200 rounded-3xl px-8 py-14 md:px-16 md:py-20 text-center shadow-lg'>

                <div className='flex items-center justify-center gap-2 mb-6'>
                    <Users className='w-5 h-5 text-orange-600'/>
                    <p className='text-amber-600 font-semibold'>Your Campus Journey Starts Here</p>
                </div>

                <h2 className='text-3xl md:text-5xl font-bold text-gray-900 leading-tight max-w-3xl mx-auto'>Be Part of Something Bigger</h2>
                <p className='text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed text-base md:text-lg'>
                    Connect with students, join exciting clubs, participate in events and share your creativity. Your campus community is waiting for you
                </p>

                <div className='flex flex-wrap justify-center gap-4 mt-9'>
                    <Link to="/register" className='inline-flex items-center gap-2 text-purple-400 border px-8 py-3.5 rounded-full font-semibold hover:bg-purple-700 hover:shadow-lg hover:text- hover:-translate-y-1 transition-all duration-300'>Join Rongtuli</Link>
                    <Link to="/clubs" className='inline-flex items-center gap-2 border border-gray-200 text-gray-800 px-8 py-3.5 rounded-full font-semibold hover:bg-gray-300 hover:textorange-600 transition-all duration-300'>Explore Clubs</Link>

                </div>
            </div>
        </div>
       
    </section>
  );
}

export default CallToAction;