export interface NavItem {
  id: string;
  labelEn: string;
  labelBn: string;
  path: string;
  iconName?: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', labelEn: 'Home', labelBn: 'হোম', path: '/' },
  { id: 'about', labelEn: 'About Us', labelBn: 'আমাদের সম্পর্কে', path: '/about' },
  { id: 'projects', labelEn: 'Projects', labelBn: 'কার্যক্রম ও প্রকল্প', path: '/projects' },
  { id: 'blood-donors', labelEn: 'Blood Donors', labelBn: 'রক্তদাতা অনুসন্ধান', path: '/blood-donors' },
  { id: 'members', labelEn: 'Members', labelBn: 'সদস্যবৃন্দ', path: '/members' },
  { id: 'contact', labelEn: 'Contact', labelBn: 'যোগাযোগ', path: '/contact' },
];
