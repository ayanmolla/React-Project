import React from 'react';
// import { Navigate } from 'react-router-dom';
import Navbar from '../../Components/Header/Header';
import Hero from '../../Components/Hero/Hero';
import PresaleSection from '../../Components/PresaleSection/PresaleSection';
import Multi from '../../Components/Multi/Multi';
import PresaleTiers from '../../Components/PresaleTiers/PresaleTiers';
import Achievements from '../../Components/achievements/achievements';
import Quest from '../../Components/Quest/Quest';
import Market from '../../Components/Market/Market';
import Collection from '../../Components/Collection/Collection';

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <PresaleSection/>
      <Multi/>
      <PresaleTiers/>
      <Achievements/>
      <Quest/>
      <Market/>
      <Collection/>
    </div>
  );
};

export default Home;