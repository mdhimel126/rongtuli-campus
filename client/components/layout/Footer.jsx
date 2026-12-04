import React from 'react'

const Footer = () => {
  return (
    
    <footer className='bg-gray-900 text-white mt-16'>

        <div className='max-w-7xl mx-auto px-6 py-10'>

            <h2 className='text-2xl font-bold text-orange-400'>
                rongtuli.
            </h2>

            <p className='text-gray-400 mt-3 max-w-md'>
                A place where campus life, creativity and communicty come together.
            </p>

            <div className='border-t border-gray-700 mt-8 pt-6 text-center'>
                <p className='text-gray-400 text-xm'>
                    ©{new Date().getFullYear()}Rongtuli. All rights reserved.
                </p>

            </div>

        </div>
    </footer>
  )
}

export default Footer;