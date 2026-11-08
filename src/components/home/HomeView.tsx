import React from 'react';
import { Hero } from './Hero';
import { RecentProjects } from './RecentProjects';
import { UpcomingProjects } from './UpcomingProjects';
import { BloodDonorPreview } from './BloodDonorPreview';
import { MembersPreview } from './MembersPreview';
import { AboutSection } from './AboutSection';

export const HomeView: React.FC = () => {
  return (
    <div className="space-y-0">
      <Hero />
      <RecentProjects />
      <BloodDonorPreview />
      <UpcomingProjects />
      <MembersPreview />
      <AboutSection />
    </div>
  );
};
