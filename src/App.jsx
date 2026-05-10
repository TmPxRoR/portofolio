import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import WorkExperience from './components/WorkExperience';
import ProjectPortfolio from './components/ProjectPortfolio';
import LatestProject from './components/LatestProject';
import GetInTouch from './components/GetInTouch';
import ThankYou from './components/ThankYou';

function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-foreground)' }}>
      <Navbar />
      <Hero />
      <Introduction />
      <AboutMe />
      <Education />
      <WorkExperience />
      <ProjectPortfolio />
      <LatestProject />
      <GetInTouch />
      <ThankYou />
    </div>
  );
}

export default App;
