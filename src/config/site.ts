import { SiteSettings } from '../types';

/**
 * Centralized Foundation Settings.
 * Modify this file to change the foundation name, contacts, or branding
 * without having to edit multiple components.
 */
export const defaultSiteConfig: SiteSettings = {
  foundationName: "Praner Halishahar",
  foundationNameBn: "প্রাণের হালিশহর",
  logoUrl: "/assets/aistudio/praner_halishahar_pic_aecb8731.jpg",
  tagline: "Welcoming a New Sun for a Brighter Tomorrow",
  taglineBn: "সুন্দর আগামীর প্রত্যাশায় নতুন সূর্যকে অভিবাদন",
  description: "A non-profit humanitarian organization dedicated to poverty alleviation, emergency medical support, disaster response, and blood donation networking across Bangladesh.",
  descriptionBn: "একটি অরাজনৈতিক, অলাভজনক মানবিক সংগঠন যা সমাজকল্যাণ, জরুরি চিকিৎসা সহায়তা, রক্তদান কার্যক্রম এবং সুবিধাবঞ্চিত মানুষের পাশে দাঁড়াতে কাজ করছে।",
  emergencyHotline: "+880 1712-345678",
  phone: "+880 1819-000000",
  email: "contact@pranerhalishahar.org",
  address: "House 24, Road 5, Dhanmondi, Dhaka-1205, Bangladesh",
  addressBn: "বাড়ি ২৪, রোড ৫, ধানমন্ডি, ঢাকা-১২০৫, বাংলাদেশ",
  registrationNumber: "REG-SWF/DH-2021/894",
  establishedYear: "2020",
  socialLinks: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  stats: {
    livesImpacted: 18500,
    bloodUnitsSupplied: 4320,
    activeVolunteers: 640,
    projectsCompleted: 85,
  }
};

export const themeColors = {
  primary: "#087F5B",      // Deep Emerald Green
  primaryHover: "#066549",
  secondary: "#D8F3DC",    // Soft Green
  secondaryDark: "#95D5B2",
  accent: "#F4A261",       // Warm Orange
  accentHover: "#E76F51",
  bgLight: "#F8FAFC",
  textDark: "#1F2937",
};
