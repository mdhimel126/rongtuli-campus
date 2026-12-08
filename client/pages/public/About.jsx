import React from 'react'
import AboutHero from '../../components/about/AboutHero';
import OurStory from '../../components/about/OurStory';
import MissionVision from '../../components/about/MissionVision';
import CoreValues from '../../components/about/CoreValues';
import CallToAction from '../../components/home/CallToAction';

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