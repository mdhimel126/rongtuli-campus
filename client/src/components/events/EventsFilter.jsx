import React from 'react'

const EventsFilter = ({searchTerm, setSearchTerm, selectedCategory, setSelectedCategory}) => {

    const categories=["All Clubs","Cultural","Photography","Debate","Programming","Sports","Social"];
  return (
    <section className='bg-white py-12'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='flex flex-col md:flex-row gap-5'>
            <div className='flex-1'>
                <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} placeholder='Search clubs by name....' className='w-full outline-none focus:border-amber-500 transition-colors' />
            </div>


        <div className='w-full md:w-64'>
           <select value={selectedCategory} onChange={(e)=>setSelectedCategory(e.target.value)} className='w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-amber-500 bg-white'>
            {categories.map((category)=>(
                <option key={category} value={category}>{category}</option>
            ))}
           </select>
        </div>
      </div>
      </div>
    </section>
  )
}

export default EventsFilter;