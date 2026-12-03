import React, { useState } from 'react';
import { 
  Heart, 
  Menu, 
  X, 
  Globe, 
  Droplet, 
  Users, 
  FolderKanban, 
  PhoneCall, 
  ShieldCheck, 
  Info,
  Home
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { 
    language, 
    toggleLanguage, 
    t, 
    currentPage, 
    setCurrentPage, 
    settings, 
    setIsDonationModalOpen,
    isAdminLoggedIn
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'about', label: t.about, icon: Info },
    { id: 'projects', label: t.projects, icon: FolderKanban },
    { id: 'blood-donors', label: t.bloodDonors, icon: Droplet, highlight: true },
    { id: 'members', label: t.members, icon: Users },
    { id: 'contact', label: t.contact, icon: PhoneCall },
  ];

  const handleNavClick = (pageId: any) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs">
      {/* Top Emergency & Announcement Ribbon */}
      <div className="bg-[#087F5B] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#F4A261] animate-ping" />
            <span className="font-medium">
              {language === 'bn' 
                ? 'জরুরি রক্তের প্রয়োজনে আমাদের ২৪/৭ হটলাইনে কল করুন:' 
                : 'For 24/7 Emergency Blood Helpline:'}
            </span>
            <a href={`tel:${settings.emergencyHotline}`} className="font-bold underline tracking-wider hover:text-[#D8F3DC]">
              {settings.emergencyHotline}
            </a>
          </div>
          <div className="flex items-center gap-4 text-emerald-100">
            <button 
              onClick={() => handleNavClick('admin')}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer text-xs"
              title="Admin Access"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAdminLoggedIn ? (language === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Panel') : (language === 'bn' ? 'অ্যাডমিন' : 'Admin')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Foundation Name */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {settings.logoUrl ? (
              <div className="h-12 sm:h-14 rounded-xl overflow-hidden shadow-md border border-gray-200/80 bg-[#0d1b2a] shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={settings.logoUrl}
                  alt={language === 'bn' ? settings.foundationNameBn : settings.foundationName}
                  className="h-full w-auto object-contain"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#087F5B] to-[#066549] flex items-center justify-center text-white shadow-md shadow-[#087F5B]/20 group-hover:scale-105 transition-transform">
                <Heart className="w-6 h-6 fill-white text-white" />
              </div>
            )}
            <div>
              <span className="block text-lg sm:text-xl font-extrabold text-gray-900 leading-tight group-hover:text-[#087F5B] transition-colors">
                {language === 'bn' ? settings.foundationNameBn : settings.foundationName}
              </span>
              <span className="block text-xs font-medium text-gray-500">
                {language === 'bn' ? settings.taglineBn : settings.tagline}
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#D8F3DC] text-[#087F5B]'
                      : item.highlight
                      ? 'text-red-600 hover:bg-red-50 hover:text-red-700'
                      : 'text-gray-700 hover:text-[#087F5B] hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${item.highlight ? 'text-red-500' : ''}`} />
                  {item.label}
                  {item.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:border-[#087F5B] hover:text-[#087F5B] bg-white transition-colors cursor-pointer"
              title="Toggle Language / ভাষা পরিবর্তন"
            >
              <Globe className="w-4 h-4 text-[#087F5B]" />
              <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
            </button>

            {/* Donate CTA */}
            <Button
              variant="accent"
              size="md"
              icon={<Heart className="w-4 h-4 fill-white" />}
              onClick={() => setIsDonationModalOpen(true)}
            >
              {t.donateNow}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 text-xs font-bold rounded-lg border border-gray-200 text-gray-700 bg-white"
            >
              {language === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          <div className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D8F3DC] text-[#087F5B]'
                      : item.highlight
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.highlight && (
                    <span className="text-[10px] uppercase font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                      Emergency
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 border-t border-gray-100 space-y-2">
              <Button
                variant="accent"
                fullWidth
                icon={<Heart className="w-4 h-4 fill-white" />}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsDonationModalOpen(true);
                }}
              >
                {t.donateNow}
              </Button>

              <button
                onClick={() => handleNavClick('admin')}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-500 hover:text-gray-900"
              >
                <ShieldCheck className="w-4 h-4 text-[#087F5B]" />
                {language === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Portal'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
