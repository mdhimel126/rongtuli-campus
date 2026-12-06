import React from 'react'
import {Link} from "react-router-dom";

import HeroSection from '../../components/home/HeroSection';
import FeaturedClubs from '../../components/home/FeaturedClubs';
import UpcomingEvents from '../../components/home/UpcomingEvents';
import StudentCommunity from '../../components/home/StudentCommunity';
import CreativeShowcase from '../../components/home/CreativeShowcase';
import CallToAction from '../../components/home/CallToAction';




const Home = () => {
  return (
    <div className="bg-[#FAF8F3]">
      
     
      <HeroSection/>

      <FeaturedClubs/>

      <UpcomingEvents/>

      <StudentCommunity/>

      <CreativeShowcase/>

      <CallToAction/>


      

    </div>
  );
}

export default Home;