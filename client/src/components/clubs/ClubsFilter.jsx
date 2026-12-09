import React from 'react'

const ClubsFilter = ({searchTerm,setSearchTerm,selectedCategory,setSelectedCategory}) => {
    const categories=["All Clubs","Cultural","Photography","Debate","Programming","Sports","Social"];

  return (
    <section className='bg-white py-12'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='max-w-2xl mx-auto mb-10'>
            <div className='flex items-center border border-gray-200 rounded-full px-5 py-4 shadow-sm'>
                <span className='text-gray-400 text-xl mr-3'>🔍</span>
                <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} placeholder='Search clubs by name....' className='w-full outline-none text-gray-700 bg-transparent' />
            </div>
        </div>


        <div className='flex flex-wrap justify-center gap-3'>
            {categories.map((category)=>(
                <button key={category} onClick={()=>setSelectedCategory(category)} className={`px-6 py-2.5 rounded-full font-medium transition-colors ${selectedCategory === category ? "bg-amber-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-600"}`}>{category}</button>
            ))}
        </div>
      </div>
    </section>
  )
}

export default ClubsFilter;