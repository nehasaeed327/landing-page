import React from 'react';
import Navbar from './components/Navbar';
 import Hero from './components/Hero';
 import Stats from './components/Stats';
 import Features from './components/Features';

 import Collaboration from './components/Collaboration';
 import FeaturesList from './components/FeaturesList';

import Footer from './components/Footer';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <>
      <Navbar />
       <Hero />
       <Stats />
       <Features />
       <Collaboration/>
           <FeaturesList/>
               <FinalCTA/>
                   <Footer/>
      
    </>
  );
}

export default App;

