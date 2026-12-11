import React from 'react'
import {useState} from "react";
import EventsHero from '../../components/events/EventsHero';
import EventsFilter from '../../components/events/EventsFilter';
import EventsList from '../../components/events/EventsList';

const Events = () => {

  const [searchTerm, setSearchTerm]=useState("");
  const [selectedCategory, setSelectedCategory]=useState("All Events");

  return (
    <div>
      <EventsHero/>

      <EventsFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      <EventsList searchTerm={searchTerm} selectedCategory={selectedCategory} />
    </div>
  )
}

export default Events;