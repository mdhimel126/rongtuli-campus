import React from 'react'
import { useState } from 'react';
import ClubsHero from '../../components/clubs/ClubsHero';
import ClubsFilter from '../../components/clubs/ClubsFilter';
import ClubList from '../../components/clubs/ClubList';

const ExploreClubs = () => {

  const [searchTerm,setSearchTerm]=useState("");
  const [selectedCategory,setSelectedCategory]=useState("All Clubs");
  return (
    <div>
      <ClubsHero/>
      <ClubsFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
      <ClubList searchTerm={searchTerm} selectedCategory={selectedCategory}/>
    </div>
  )
}

export default ExploreClubs;