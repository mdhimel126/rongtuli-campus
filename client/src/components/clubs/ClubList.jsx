import React from 'react'

const ClubList = ({searchTerm,selectedCategory}) => {
    const clubs=[
        {
            id:1,
            name:"Cultural Club",
            category:"Cultural",
            icon:"",
            description:""
        },
        {
            id:2,
            name:"Photography Club",
            category:"Photography",
            icon:"",
            description:""
        },
        {
            id:3,
            name:"Debate Club",
            category:"Debate",
            icon:"",
            description:""
        },
        {
            id:4,
            name:"Programming Club",
            category:"Programming",
            icon:"",
            description:""
        },
        {
            id:5,
            name:"Sports Club",
            category:"Sports",
            icon:"",
            description:""
        },
        {
            id:6,
            name:"Social Welfare Club",
            category:"Social",
            icon:"",
            description:""
        },
        
    ];

    const filteredClubs=clubs.filter((club)=>{
        const matchesSearch=club.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory=selectedCategory === "All Clubs" || club.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
  return (
    <section className='bg-[#FAF8F3] py-16'>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='mb-10'>
                <p className='text-amber-600 font-semibold mb-3'>Find Your Community</p>
                <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Explore University Clubs</h2>
                <p className='text-gray-600 mt-3'>Discover communities that match your interests</p>
            </div>

            {filteredClubs.length>0 ?(
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>
                {filteredClubs.map((club)=>(
                    <div key={club.id} className='bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg transition-shadow'>
                        {/* <div className='w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-3xl mb-5'>{club.icon}</div> */}
                        <p className='text-amber-600 text-sm font-semibold mb-2'>{club.category}</p>
                        <h3 className='text-xl font-bold text-gray-900'>{club.name}</h3>
                        {/* <p className='text-gray-600 mt-3 leading-relaxed'>{club.description}</p> */}
                        <button className='mt-6 text-amber-600 font-semibold hover:text-amber-700 transition-colors'>View Details →</button>
                    </div>
                ))}
            </div>
            ):(
                <div className='text-center py-16'>
                    <div className='text-5xl mb-4'></div>
                    <h3 className='text-2xl font-bold text-gray-900'>No clubs found</h3>
                    <p className='text-gray-500 mt-3'>Try searching with a different name or category</p>
                </div>
            )}
            </div>    
      
    </section>
  );
}


export default ClubList;



