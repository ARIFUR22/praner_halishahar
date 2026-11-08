/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomeView } from './components/home/HomeView';
import { ProjectsView } from './components/projects/ProjectsView';
import { BloodDonorsView } from './components/blood-donors/BloodDonorsView';
import { MembersView } from './components/members/MembersView';
import { AboutView } from './components/about/AboutView';
import { ContactView } from './components/contact/ContactView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { DonationModal } from './components/projects/DonationModal';
import { DonorRegisterModal } from './components/blood-donors/DonorRegisterModal';
import { VolunteerApplicationModal } from './components/members/VolunteerApplicationModal';

const AppContent: React.FC = () => {
  const { 
    currentPage, 
    isDonorRegisterModalOpen, 
    setIsDonorRegisterModalOpen,
    isVolunteerModalOpen,
    setIsVolunteerModalOpen,
    language
  } = useApp();

  return (
    <div className={`min-h-screen flex flex-col bg-white text-gray-800 selection:bg-[#D8F3DC] selection:text-[#087F5B] ${
      language === 'bn' ? 'font-bangla' : ''
    }`}>
      {/* Top Header & Navbar */}
      <Navbar />

      {/* Main Routed Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && <HomeView />}
        {currentPage === 'about' && <AboutView />}
        {currentPage === 'projects' && <ProjectsView />}
        {currentPage === 'blood-donors' && <BloodDonorsView />}
        {currentPage === 'members' && <MembersView />}
        {currentPage === 'contact' && <ContactView />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Modals */}
      <DonationModal />
      
      <DonorRegisterModal
        isOpen={isDonorRegisterModalOpen}
        onClose={() => setIsDonorRegisterModalOpen(false)}
      />

      <VolunteerApplicationModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
