import React from 'react'

import OurStory from "../../components/about/OurStory.jsx";
import AboutHero from "../../components/about/AboutHero.jsx"
import MissionVision from '../../components/about/MissionVision.jsx';
import CoreValues from '../../components/about/CoreValues.jsx';
import CallToAction from '../../components/home/CallToAction.jsx';

const About = () => {
  return (
    <div>
       
       <AboutHero/>
       <OurStory/>
       <MissionVision/>

       <CoreValues/>
       <CallToAction/>
    </div>
  )
}

export default About;