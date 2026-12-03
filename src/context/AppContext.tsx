import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Language, 
  Project, 
  BloodDonor, 
  Member, 
  SiteSettings, 
  DonationAccount, 
  DonationSubmission 
} from '../types';
import { StorageService } from '../lib/storage';
import { translations } from '../lib/translations';

export type PageRoute = 'home' | 'about' | 'projects' | 'blood-donors' | 'members' | 'contact' | 'admin';

interface AppContextType {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: typeof translations['en'];

  // Navigation
  currentPage: PageRoute;
  setCurrentPage: (page: PageRoute) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;

  // Data
  projects: Project[];
  donors: BloodDonor[];
  members: Member[];
  settings: SiteSettings;
  donationAccounts: DonationAccount[];
  donations: DonationSubmission[];

  // CRUD Actions
  refreshData: () => void;
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;

  registerDonor: (donor: Omit<BloodDonor, 'id' | 'registeredAt'>) => BloodDonor;
  updateDonor: (donor: BloodDonor) => void;
  deleteDonor: (id: string) => void;

  addMember: (member: Member) => void;
  updateMember: (member: Member) => void;
  deleteMember: (id: string) => void;

  updateSettings: (settings: SiteSettings) => void;
  updateDonationAccounts: (accounts: DonationAccount[]) => void;
  submitDonation: (donation: Omit<DonationSubmission, 'id' | 'date' | 'status'>) => void;
  addAdminDonation: (donation: Omit<DonationSubmission, 'id'>) => void;
  verifyDonation: (id: string, status: 'verified' | 'rejected') => void;
  deleteDonation: (id: string) => void;

  // Admin Auth (server-verified in-memory Bearer token)
  isAdminLoggedIn: boolean;
  adminEmail: string | null;
  adminLogin: (email: string, pass: string) => Promise<{ ok: boolean; error?: string }>;
  adminLogout: () => Promise<void>;

  // Global Modals
  isDonationModalOpen: boolean;
  setIsDonationModalOpen: (open: boolean) => void;
  isDonorRegisterModalOpen: boolean;
  setIsDonorRegisterModalOpen: (open: boolean) => void;
  isVolunteerModalOpen: boolean;
  setIsVolunteerModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('swf_lang');
      return (saved === 'bn' || saved === 'en') ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Data states
  const [projects, setProjects] = useState<Project[]>(() => StorageService.getProjects());
  const [donors, setDonors] = useState<BloodDonor[]>(() => StorageService.getDonors());
  const [members, setMembers] = useState<Member[]>(() => StorageService.getMembers());
  const [settings, setSettings] = useState<SiteSettings>(() => StorageService.getSettings());
  const [donationAccounts, setDonationAccounts] = useState<DonationAccount[]>(() => StorageService.getDonationAccounts());
  const [donations, setDonations] = useState<DonationSubmission[]>(() => StorageService.getDonations());
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const isAdminLoggedIn = Boolean(adminToken);

  // Modals
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isDonorRegisterModalOpen, setIsDonorRegisterModalOpen] = useState(false);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('swf_lang', lang);
      document.documentElement.lang = lang;
    } catch (e) {
      console.warn("Storage error", e);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'bn' : 'en');
  };

  const refreshData = () => {
    setProjects(StorageService.getProjects());
    setDonors(StorageService.getDonors());
    setMembers(StorageService.getMembers());
    setSettings(StorageService.getSettings());
    setDonationAccounts(StorageService.getDonationAccounts());
    setDonations(StorageService.getDonations());
  };

  const addProject = (project: Project) => {
    const updated = [project, ...projects];
    setProjects(updated);
    StorageService.saveProjects(updated);
  };

  const updateProject = (project: Project) => {
    const updated = projects.map(p => p.id === project.id ? project : p);
    setProjects(updated);
    StorageService.saveProjects(updated);
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    StorageService.saveProjects(updated);
  };

  const registerDonor = (donorData: Omit<BloodDonor, 'id' | 'registeredAt'>) => {
    const newDonor = StorageService.addDonor(donorData);
    setDonors(StorageService.getDonors());
    return newDonor;
  };

  const updateDonor = (donor: BloodDonor) => {
    const updated = donors.map(d => d.id === donor.id ? donor : d);
    setDonors(updated);
    StorageService.saveDonors(updated);
  };

  const deleteDonor = (id: string) => {
    const updated = donors.filter(d => d.id !== id);
    setDonors(updated);
    StorageService.saveDonors(updated);
  };

  const addMember = (member: Member) => {
    const updated = [...members, member];
    setMembers(updated);
    StorageService.saveMembers(updated);
  };

  const updateMember = (member: Member) => {
    const updated = members.map(m => m.id === member.id ? member : m);
    setMembers(updated);
    StorageService.saveMembers(updated);
  };

  const deleteMember = (id: string) => {
    const updated = members.filter(m => m.id !== id);
    setMembers(updated);
    StorageService.saveMembers(updated);
  };

  const updateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    StorageService.saveSettings(newSettings);
  };

  const updateDonationAccounts = (accounts: DonationAccount[]) => {
    setDonationAccounts(accounts);
    StorageService.saveDonationAccounts(accounts);
  };

  const submitDonation = (donationData: Omit<DonationSubmission, 'id' | 'date' | 'status'>) => {
    StorageService.addDonationSubmission(donationData);
    setDonations(StorageService.getDonations());
  };

  const addAdminDonation = (donationData: Omit<DonationSubmission, 'id'>) => {
    const newSlip: DonationSubmission = {
      ...donationData,
      id: 'sub-' + Date.now(),
    };
    const updated = [newSlip, ...donations];
    setDonations(updated);
    StorageService.saveDonations(updated);
  };

  const verifyDonation = (id: string, status: 'verified' | 'rejected') => {
    const updated = donations.map(d => d.id === id ? { ...d, status } : d);
    setDonations(updated);
    StorageService.saveDonations(updated);
  };

  const deleteDonation = (id: string) => {
    const updated = donations.filter(d => d.id !== id);
    setDonations(updated);
    StorageService.saveDonations(updated);
  };

  const adminLogin = async (
    email: string,
    pass: string
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: pass }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.status === 404 || response.status === 405) {
        return {
          ok: false,
          error: 'Authentication endpoint (/api/admin/login) is not available on this server.',
        };
      }
      if (!response.ok || !data?.token) {
        return {
          ok: false,
          error: data?.error || 'Invalid email or password.',
        };
      }

      setAdminToken(data.token);
      setAdminEmail(data.email || email.trim());
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Unable to reach authentication server. Please try again.',
      };
    }
  };

  const adminLogout = async () => {
    const token = adminToken;
    setAdminToken(null);
    setAdminEmail(null);
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Ignore network errors on logout after local state is cleared
      }
    }
  };

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const t = translations[language];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        currentPage,
        setCurrentPage,
        selectedProjectId,
        setSelectedProjectId,
        projects,
        donors,
        members,
        settings,
        donationAccounts,
        donations,
        refreshData,
        addProject,
        updateProject,
        deleteProject,
        registerDonor,
        updateDonor,
        deleteDonor,
        addMember,
        updateMember,
        deleteMember,
        updateSettings,
        updateDonationAccounts,
        submitDonation,
        addAdminDonation,
        verifyDonation,
        deleteDonation,
        isAdminLoggedIn,
        adminEmail,
        adminLogin,
        adminLogout,
        isDonationModalOpen,
        setIsDonationModalOpen,
        isDonorRegisterModalOpen,
        setIsDonorRegisterModalOpen,
        isVolunteerModalOpen,
        setIsVolunteerModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
