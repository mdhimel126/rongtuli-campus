import React from 'react'

const Footer = () => {
  return (
    
    <footer className='bg-gray-900 text-white mt-10'>

        <div className='max-w-7xl mx-auto px-6 py-8'>

            <h2 className='text-2xl font-bold text-orange-400'>
                Rongtuli
            </h2>

            <p className='text-gray-400 mt-2 max-w-md'>
                A place where campus life, creativity and communicty come together.
            </p>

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