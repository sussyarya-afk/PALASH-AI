import React from 'react';
import { LandingNavbar } from './components/LandingNavbar';
import { CinematicHero } from './components/CinematicHero';
import { MissionSection } from './components/MissionSection';
import { SolutionSection } from './components/SolutionSection';
import { FeaturesSection } from './components/FeaturesSection';
import { WorkflowSection } from './components/WorkflowSection';
import { FinalCTA } from './components/FinalCTA';
import { LandingFooter } from './components/LandingFooter';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0C1A12] text-[#101713]">
      <a
        href="#mission"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#E87836] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101713]"
      >
        Skip to content
      </a>
      <LandingNavbar />
      <main>
        <CinematicHero />
        <MissionSection />
        <SolutionSection />
        <FeaturesSection />
        <WorkflowSection />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
