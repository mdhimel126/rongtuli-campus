import React from 'react'
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    
    <footer className='bg-gray-900 text-white mt-10'>

        <div className='max-w-7xl mx-auto px-6 py-8'>

            <h2 className='text-2xl font-bold text-orange-400'>
                Rongtuli
            </h2>

            <p className='text-gray-400 mt-2 max-w-md'>
                A place where campus life, creativity and community come together.
            </p>

            {/* <div className='mt-8 flex flex-wrap gap-6'>
                <Link to="/" className='text-gray-400 hover:text-amber-400 transition'>Home</Link>
                <Link to="/about" className='text-gray-400 hover:text-amber-400 transition'>About</Link>
                <Link to="/clubs" className='text-gray-400 hover:text-amber-400 transition'>Clubs</Link>
                <Link to="/events" className='text-gray-400 hover:text-amber-400 transition'>Events</Link>
                <Link to="/showcase" className='text-gray-400 hover:text-amber-400 transition'>Showcase</Link>
                <Link to="/contact" className='text-gray-400 hover:text-amber-400 transition'>Contact</Link>
            </div>     */}
            
            <div className='border-t border-gray-700 mt-8 pt-4 text-center'>
    
                <p className='text-gray-400 text-xm'>
                    ©{new Date().getFullYear()}Rongtuli. All rights reserved.
                </p>

            </div>

        </div>
    </footer>
  )
}

export default Footer;