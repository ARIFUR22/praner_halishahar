import React from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { DonationSection } from './DonationSection';

export const DonationModal: React.FC = () => {
  const { 
    isDonationModalOpen, 
    setIsDonationModalOpen, 
    language, 
    t, 
    selectedProjectId,
    projects 
  } = useApp();

  const selectedProj = projects.find(p => p.id === selectedProjectId);
  const title = selectedProj 
    ? (language === 'bn' ? selectedProj.titleBn : selectedProj.title)
    : undefined;

  return (
    <Modal
      isOpen={isDonationModalOpen}
      onClose={() => setIsDonationModalOpen(false)}
      title={language === 'bn' ? 'মানবতার সেবায় আপনার অনুদান' : 'Make a Compassionate Donation'}
      subtitle={language === 'bn' ? 'আপনার প্রতিটি টাকা সরাসরি চরাঞ্চল ও দুর্গত মানুষের কল্যাণে ব্যবহৃত হবে।' : '100% of your generous donation directly serves families in need.'}
      maxWidth="2xl"
    >
      <DonationSection
        projectId={selectedProjectId || undefined}
        projectTitle={title}
        onSuccess={() => setIsDonationModalOpen(false)}
      />
    </Modal>
  );
};
