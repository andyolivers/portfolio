import React from 'react';
import { Banner } from '../banner/Banner';
import { Projects } from '../projects/Projects';
import { Education } from '../education/Education';
import { Timeline } from '../timeline/Timeline';
import './styles.css';

export const Resume = () => (
  <div className="hero-wrapper">
    <main className="hero-main">
      <Banner />
      <Projects />
      <Timeline />
      <Education />
    </main>
    <footer>
      <p>André Oliveira © {new Date().getFullYear()}</p>
    </footer>
  </div>
);
