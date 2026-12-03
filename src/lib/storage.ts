import { Project, BloodDonor, Member, SiteSettings, DonationAccount, DonationSubmission } from '../types';
import { defaultSiteConfig } from '../config/site';
import { defaultDonationAccounts } from '../config/donation';

const STORAGE_KEYS = {
  PROJECTS: 'swf_projects_v1',
  DONORS: 'swf_donors_v1',
  MEMBERS: 'swf_members_v1',
  SETTINGS: 'swf_settings_v2',
  DONATIONS: 'swf_donations_v1',
  DONATION_ACCOUNTS: 'swf_accounts_v1',
  ADMIN_SESSION: 'swf_admin_session_v1',
};

// Initial Projects Data
export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Winter Warmth for Northern Distressed Communities',
    titleBn: 'উত্তরাঞ্চলের অসহায় শীতার্তদের মাঝে শীতবস্ত্র বিতরণ',
    slug: 'winter-warmth-campaign',
    shortDescription: 'Distributing 3,000 high-quality blankets and warm clothing packages to destitute elderly and children in Kurigram, Rangpur and Dinajpur.',
    shortDescriptionBn: 'কুড়িগ্রাম, রংপুর ও দিনাজপুরের চরাঞ্চলের ৩,০০০ দরিদ্র শীতার্ত পরিবারের মাঝে উন্নতমানের কম্বল ও শীতের পোশাক উপহার প্রদান কর্মসূচি।',
    fullDescription: 'Every winter, severe cold waves sweep across northern Bangladesh, causing acute hardship to low-income agricultural laborers, homeless elderly, and young children. Our team mobilizes volunteer convoys to reach isolated riverine islands (chars) and deliver direct warmth. Each package contains a thick fleece blanket, thermal cap, socks, and petroleum jelly.',
    fullDescriptionBn: 'প্রতি বছর শৈত্যপ্রবাহে উত্তরাঞ্চলের চরাঞ্চলের মানুষ নিদারুণ কষ্টে দিনাতিপাত করে। আলোর দিশা ফাউন্ডেশন সরাসরি দুর্গম চরে গিয়ে প্রকৃত অভাবী মানুষের হাতে গরম কাপড় ও কম্বল তুলে দেয়। প্রতিটি প্যাকেটে থাকছে একটি মোটা ডাবল কম্বল, মাফলার, কানটুপি ও ভ্যাসলিন।',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    status: 'ongoing',
    category: 'winter-warmth',
    startDate: '2026-10-15',
    endDate: '2027-01-31',
    location: 'Kurigram, Rangpur & Dinajpur',
    locationBn: 'কুড়িগ্রাম, রংপুর ও দিনাজপুর',
    targetAmount: 450000,
    raisedAmount: 320000,
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'Safe Clean Drinking Water: Deep Tube-well Installation',
    titleBn: 'উপকূলীয় চরাঞ্চলে নিরাপদ সুপেয় পানির গভীর নলকূপ স্থাপন',
    slug: 'clean-drinking-water-initiative',
    shortDescription: 'Installing arsenic-free deep tube-wells and solar filtration systems in salinity-hit coastal villages of Satkhira and Barguna.',
    shortDescriptionBn: 'সাতক্ষীরা ও বরগুনার লবণাক্ত উপকূলীয় গ্রামে আর্সেনিকমুক্ত গভীর নলকূপ ও সোলার পানি বিশুদ্ধকরণ প্ল্যান্ট স্থাপন প্রকল্প।',
    fullDescription: 'Drinking saline and arsenic-contaminated water causes severe chronic kidney and gastrointestinal illnesses in coastal belts. We drill 800+ feet deep aquifers and install sturdy community pumps with concrete platforms, providing pure water to over 250 families per well.',
    fullDescriptionBn: 'উপকূলীয় অঞ্চলে সুপেয় পানির সংকট অত্যন্ত তীব্র। আমাদের এই প্রকল্পের মাধ্যমে ৮০০ ফুট গভীর নলকূপ ও টেকসই প্ল্যাটফর্ম তৈরি করে প্রতিদিন শত শত গ্রামবাসীর জন্য নিরাপদ সুপেয় পানি নিশ্চিত করা হচ্ছে।',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?auto=format&fit=crop&w=1200&q=80',
    status: 'ongoing',
    category: 'clean-water',
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    location: 'Satkhira & Barguna Coastal Belt',
    locationBn: 'শ্যামনগর, সাতক্ষীরা ও তালতলী, বরগুনা',
    targetAmount: 600000,
    raisedAmount: 485000,
    featured: true,
  },
  {
    id: 'proj-3',
    title: 'Free Specialized Eye & Healthcare Camp 2026',
    titleBn: 'বিনামূল্যে চক্ষু চিকিৎসা, ছানি অপারেশন ও হেলথ ক্যাম্প',
    slug: 'free-eye-healthcare-camp',
    shortDescription: 'Conducted comprehensive health screenings for 1,200 villagers, including 85 successful cataract surgeries and free prescription eyeglasses.',
    shortDescriptionBn: '১,২০০ সুবিধাবঞ্চিত মানুষকে বিশেষজ্ঞ ডাক্তার দ্বারা চিকিৎসাসেবা, ৮৫ জন প্রবীণকে ছানি অপারেশন ও বিনামূল্যে ঔষধ এবং চশমা প্রদান।',
    fullDescription: 'Partnering with certified ophthalmologists and medical colleges, our team transformed a local school into a temporary hospital. Patients received blood glucose checks, blood pressure monitoring, eye refractions, and free medicine supplies.',
    fullDescriptionBn: 'অভিজ্ঞ চিকিৎসক ও সার্জনদের সমন্বয়ে আয়োজিত এই ক্যাম্পে প্রত্যন্ত অঞ্চলের বৃদ্ধ ও মা-বোনদের বিনামূল্যে স্বাস্থ্য পরীক্ষা এবং জটিল চোখের রোগীদের আধুনিক হাসপাতালে নিয়ে ছানি অপারেশন করানো হয়।',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    status: 'completed',
    category: 'healthcare',
    startDate: '2026-05-10',
    endDate: '2026-05-20',
    location: 'Dohar & Nawabganj, Dhaka',
    locationBn: 'দোহার ও নবাবগঞ্জ, ঢাকা',
    targetAmount: 250000,
    raisedAmount: 255000,
    featured: false,
  },
  {
    id: 'proj-4',
    title: 'Ramadan 2027 Nourishment & Food Rations',
    titleBn: 'আসন্ন পবিত্র মাহে রমজানে ৫০০ অসহায় পরিবারকে খাদ্য সহায়তা',
    slug: 'ramadan-food-rations-upcoming',
    shortDescription: 'Preparing month-long grocery baskets with rice, lentils, oil, chickpeas, dates and sugar for impoverished daily-wage earners.',
    shortDescriptionBn: 'রোজার মাসে দিনমজুর ও এতিম পরিবারের জন্য এক মাসের প্রয়োজনীয় চাল, ডাল, তেল, ছোলা, খেজুর ও চিনি সম্বলিত খাদ্য ঝুড়ি বিতরণ প্রস্তুতি।',
    fullDescription: 'In preparation for holy Ramadan, we are raising funds to deliver heavy rations to 500 hand-to-mouth families so they can observe their fasts with dignity and peace of mind.',
    fullDescriptionBn: 'দিনমজুর, রিকশাচালক ও বিধবা পরিবারগুলোর জন্য পবিত্র রমজানের পুরো মাসের সেহরি ও ইফতারের খাদ্যসামগ্রী পৌঁছে দেওয়াই এই উদ্যোগের মূল লক্ষ্য।',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
    status: 'upcoming',
    category: 'food-support',
    startDate: '2027-02-01',
    expectedDate: 'February 2027',
    location: 'Sylhet & Sunamganj Haor Areas',
    locationBn: 'সিলেট ও সুনামগঞ্জ হাওর অঞ্চল',
    targetAmount: 750000,
    raisedAmount: 110000,
    featured: true,
  }
];

// Initial Blood Donors Data
export const initialBloodDonors: BloodDonor[] = [
  {
    id: 'donor-1',
    fullName: 'Tanvir Ahmed',
    fullNameBn: 'তানভীর আহমেদ',
    phone: '+880 1711-223344',
    email: 'tanvir.ahmed@example.com',
    bloodGroup: 'O+',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    upazila: 'Mirpur',
    upazilaBn: 'মিরপুর',
    lastDonationDate: '2026-06-15',
    isAvailable: true,
    totalDonations: 8,
    consentAgreed: true,
    registeredAt: '2026-01-10',
    verified: true,
  },
  {
    id: 'donor-2',
    fullName: 'Sumaiya Rahman',
    fullNameBn: 'সুমাইয়া রহমান',
    phone: '+880 1822-445566',
    email: 'sumaiya.rahman@example.com',
    bloodGroup: 'A+',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    upazila: 'Dhanmondi',
    upazilaBn: 'ধানমন্ডি',
    lastDonationDate: '2026-09-02',
    isAvailable: false, // Donated recently (< 90 days)
    totalDonations: 4,
    consentAgreed: true,
    registeredAt: '2026-02-14',
    verified: true,
  },
  {
    id: 'donor-3',
    fullName: 'Mahmudul Hasan',
    fullNameBn: 'মাহমুদুল হাসান',
    phone: '+880 1933-778899',
    bloodGroup: 'B+',
    district: 'Chittagong',
    districtBn: 'চট্টগ্রাম',
    upazila: 'Panchlaish',
    upazilaBn: 'পাঁচলাইশ',
    lastDonationDate: '2026-04-18',
    isAvailable: true,
    totalDonations: 12,
    consentAgreed: true,
    registeredAt: '2025-11-20',
    verified: true,
  },
  {
    id: 'donor-4',
    fullName: 'Nusrat Jahan',
    fullNameBn: 'নুসরাত জাহান',
    phone: '+880 1644-112233',
    bloodGroup: 'AB+',
    district: 'Sylhet',
    districtBn: 'সিলেট',
    upazila: 'Sylhet Sadar',
    upazilaBn: 'সিলেট সদর',
    lastDonationDate: '2026-03-10',
    isAvailable: true,
    totalDonations: 5,
    consentAgreed: true,
    registeredAt: '2026-03-05',
    verified: true,
  },
  {
    id: 'donor-5',
    fullName: 'Kazi Farhan',
    fullNameBn: 'কাজী ফারহান',
    phone: '+880 1755-998877',
    bloodGroup: 'O-',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    upazila: 'Uttara',
    upazilaBn: 'উত্তরা',
    lastDonationDate: '2026-05-22',
    isAvailable: true,
    totalDonations: 6,
    consentAgreed: true,
    registeredAt: '2026-01-25',
    verified: true,
  },
  {
    id: 'donor-6',
    fullName: 'Ariful Islam',
    fullNameBn: 'আরিফুল ইসলাম',
    phone: '+880 1866-554433',
    bloodGroup: 'B-',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
    upazila: 'Boalia',
    upazilaBn: 'বোয়ালিয়া',
    lastDonationDate: '2026-02-11',
    isAvailable: true,
    totalDonations: 7,
    consentAgreed: true,
    registeredAt: '2026-02-01',
    verified: true,
  },
  {
    id: 'donor-7',
    fullName: 'Sadia Afroz',
    fullNameBn: 'সাদিয়া আফরোজ',
    phone: '+880 1977-332211',
    bloodGroup: 'A-',
    district: 'Khulna',
    districtBn: 'খুলনা',
    upazila: 'Sonadanga',
    upazilaBn: 'সোনাডাঙ্গা',
    lastDonationDate: '2026-07-04',
    isAvailable: true,
    totalDonations: 3,
    consentAgreed: true,
    registeredAt: '2026-04-12',
    verified: true,
  },
  {
    id: 'donor-8',
    fullName: 'Rashedul Karim',
    fullNameBn: 'রাশেদুল করিম',
    phone: '+880 1788-667788',
    bloodGroup: 'AB-',
    district: 'Comilla',
    districtBn: 'কুমিল্লা',
    upazila: 'Kotwali',
    upazilaBn: 'কোতোয়ালি',
    lastDonationDate: '2026-01-19',
    isAvailable: true,
    totalDonations: 9,
    consentAgreed: true,
    registeredAt: '2025-12-15',
    verified: true,
  }
];

// Initial Members Data
export const initialMembers: Member[] = [
  {
    id: 'mem-1',
    name: 'Engr. Rafiqul Alam',
    nameBn: 'প্রকৌশলী রফিকুল আলম',
    designation: 'Founder & President',
    designationBn: 'প্রতিষ্ঠাতা ও সভাপতি',
    role: 'executive',
    bio: 'Civil engineer and social activist devoted to rural infrastructure development and disaster relief across Bangladesh for over 15 years.',
    bioBn: '১৫ বছরেরও বেশি সময় ধরে গ্রামীণ উন্নয়ন ও দুর্যোগ মোকাবেলায় নিবেদিত সমাজকর্মী ও অভিজ্ঞ প্রকৌশলী।',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    email: 'rafiqul@alordishafoundation.org',
    joinDate: '2020-01-15',
  },
  {
    id: 'mem-2',
    name: 'Dr. Sharmin Akter',
    nameBn: 'ডা. শারমিন আক্তার',
    designation: 'Chief Medical Advisor',
    designationBn: 'প্রধান চিকিৎসা উপদেষ্টা',
    role: 'advisor',
    bio: 'Associate Professor of Medicine, leading the foundation’s mobile health camps, blood safety protocols, and health emergency responses.',
    bioBn: 'মেডিসিন বিশেষজ্ঞ চিকিৎসক, যিনি ফাউন্ডেশনের বিনামূল্যে মেডিকেল ক্যাম্প ও রক্তদান কার্যক্রমের সুরক্ষা তদারকি করেন।',
    image: 'https://images.unsplash.com/photo-1594824813589-2911b33364f9?auto=format&fit=crop&w=400&q=80',
    email: 'dr.sharmin@alordishafoundation.org',
    joinDate: '2020-03-01',
  },
  {
    id: 'mem-3',
    name: 'Tariqul Islam Chowdhury',
    nameBn: 'তারিকুল ইসলাম চৌধুরী',
    designation: 'General Secretary',
    designationBn: 'সাধারণ সম্পাদক',
    role: 'executive',
    bio: 'Oversees organizational operations, volunteer management, and project execution with utmost transparency and accountability.',
    bioBn: 'ফাউন্ডেশনের সামগ্রিক কার্যক্রম পরিচালনা, আর্থিক স্বচ্ছতা রক্ষা ও স্বেচ্ছাসেবী দল পরিচালনায় নেতৃত্ব দিচ্ছেন।',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    email: 'tariqul@alordishafoundation.org',
    joinDate: '2020-01-15',
  },
  {
    id: 'mem-4',
    name: 'Jannatul Ferdous',
    nameBn: 'জান্নাতুল ফেরদৌস',
    designation: 'Director of Women & Child Welfare',
    designationBn: 'পরিচালক, নারী ও শিশু কল্যাণ',
    role: 'coordinator',
    bio: 'Educationist actively championing orphan stipend programs, sanitary hygiene awareness, and skill development for rural women.',
    bioBn: 'সুবিধাবঞ্চিত শিশুদের উপবৃত্তি এবং গ্রামীণ নারীদের কর্মসংস্থান ও দক্ষতা উন্নয়নে আন্তরিকভাবে কাজ করছেন।',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    email: 'jannatul@alordishafoundation.org',
    joinDate: '2021-06-10',
  },
  {
    id: 'mem-5',
    name: 'Fahim Shahriar',
    nameBn: 'ফাহিম শাহরিয়ার',
    designation: 'Head of Youth Volunteer Network',
    designationBn: 'প্রধান, যুব ও স্বেচ্ছাসেবী সমন্বয়',
    role: 'coordinator',
    bio: 'Coordinates university campus ambassadors and emergency blood donor dispatch during road accidents and critical surgeries.',
    bioBn: 'বিশ্ববিদ্যালয় ভিত্তিক স্বেচ্ছাসেবী নেটওয়ার্ক ও তাৎক্ষণিক রক্তের প্রয়োজনে ডোনার সমন্বয়ে সার্বক্ষণিক সচেষ্ট।',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    email: 'fahim@alordishafoundation.org',
    joinDate: '2022-02-20',
  },
  {
    id: 'mem-6',
    name: 'Salma Khatun',
    nameBn: 'সালমা খাতুন',
    designation: 'Senior Volunteer & Field Officer',
    designationBn: 'মাঠ সমন্বয়কারী ও সমাজকর্মী',
    role: 'volunteer',
    bio: 'Grassroots community worker dedicated to field surveys, ensuring relief aid reaches only the most deserving families.',
    bioBn: 'মাঠপর্যায়ে বাড়ি বাড়ি ঘুরে প্রকৃত অভাবী পরিবার যাচাই এবং সুষ্ঠু ত্রাণ বিতরণে নিবেদিত সমাজসেবী।',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    email: 'salma@alordishafoundation.org',
    joinDate: '2022-08-15',
  }
];

export const initialDonationSubmissions: DonationSubmission[] = [
  {
    id: 'sub-1',
    donorName: 'Anonymous Supporter',
    donorPhone: '+880 1711-XXXXXX',
    amount: 5000,
    method: 'bKash',
    transactionId: 'BK9A77X2M1',
    projectId: 'proj-1',
    projectTitle: 'Winter Warmth for Northern Distressed Communities',
    isAnonymous: true,
    status: 'verified',
    date: '2026-11-02',
  },
  {
    id: 'sub-2',
    donorName: 'Habibur Rahman',
    donorPhone: '+880 1819-123456',
    amount: 15000,
    method: 'Bank',
    transactionId: 'IBBL-TRX-98231',
    projectId: 'proj-2',
    projectTitle: 'Safe Clean Drinking Water: Deep Tube-well Installation',
    isAnonymous: false,
    status: 'verified',
    date: '2026-11-05',
  }
];

// Local Storage Helper Methods
export const StorageService = {
  getProjects(): Project[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(initialProjects));
    return initialProjects;
  },

  saveProjects(projects: Project[]) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  },

  getDonors(): BloodDonor[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DONORS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(initialBloodDonors));
    return initialBloodDonors;
  },

  saveDonors(donors: BloodDonor[]) {
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
  },

  addDonor(donor: Omit<BloodDonor, 'id' | 'registeredAt'>): BloodDonor {
    const donors = this.getDonors();
    const newDonor: BloodDonor = {
      ...donor,
      id: 'donor-' + Date.now(),
      registeredAt: new Date().toISOString().split('T')[0],
      verified: true,
    };
    donors.unshift(newDonor);
    this.saveDonors(donors);
    return newDonor;
  },

  getMembers(): Member[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEMBERS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(initialMembers));
    return initialMembers;
  },

  saveMembers(members: Member[]) {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  },

  getSettings(): SiteSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSiteConfig));
    return defaultSiteConfig;
  },

  saveSettings(settings: SiteSettings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  getDonations(): DonationSubmission[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DONATIONS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(initialDonationSubmissions));
    return initialDonationSubmissions;
  },

  saveDonations(donations: DonationSubmission[]) {
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(donations));
  },

  addDonationSubmission(sub: Omit<DonationSubmission, 'id' | 'date' | 'status'>): DonationSubmission {
    const list = this.getDonations();
    const newSub: DonationSubmission = {
      ...sub,
      id: 'sub-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    list.unshift(newSub);
    this.saveDonations(list);
    return newSub;
  },

  getDonationAccounts(): DonationAccount[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DONATION_ACCOUNTS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Storage error", e);
    }
    localStorage.setItem(STORAGE_KEYS.DONATION_ACCOUNTS, JSON.stringify(defaultDonationAccounts));
    return defaultDonationAccounts;
  },

  saveDonationAccounts(accounts: DonationAccount[]) {
    localStorage.setItem(STORAGE_KEYS.DONATION_ACCOUNTS, JSON.stringify(accounts));
  },

  // Admin Auth Status
  isAdminLoggedIn(): boolean {
    return localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true';
  },

  setAdminLoggedIn(val: boolean) {
    if (val) {
      localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    }
  }
};
