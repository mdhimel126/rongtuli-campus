import React from 'react'
import {useParams, Link} from "react-router-dom";
import clubs from "../../utils/clubsData"

import ClubDetailsHero from '../../components/clubDetails/ClubDetailsHero';
import AboutClub from '../../components/clubDetails/AboutClub';
import ClubActivities from '../../components/clubDetails/ClubActivities';
import ClubAdminInfo from '../../components/clubDetails/ClubAdminInfo';
import ClubUpcomingEvents from '../../components/clubDetails/ClubUpcomingEvents';

const ClubDetails = () => {

  const {id}=useParams();
  const club=clubs.find((item)=> item.id === Number(id));

  if(!club){

   return(
    <div className='min-h-[60vh] flex flex-col items-center justify-center text-center px-6'>
      <h2 className='text-3xl font-bold text-gray-800'>Club Not Found</h2>
      <p className='text-gray-500 mt-3'>Sorry, the club you are looking for does not exist</p>
      <Link to="/clubs" className='mt-6 bg-amber-600 text-white px-6 my-3 rounded-lg hover:bg-orange-700 transition'>Explore Clubs</Link>
    </div>
   );


  }
  return (
    <div>
      <ClubDetailsHero club={club}/>
      <AboutClub  club={club}/>
      <ClubActivities club={club}/>
      <ClubAdminInfo club={club}/>
      <ClubUpcomingEvents club={club}/>
    </div>
  )
}

export default ClubDetails;