/**
 * Core TypeScript definitions for the Social Welfare Foundation platform.
 * Modular and easily extendable for future custom fields.
 */

export type Language = 'en' | 'bn';

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type ProjectStatus = 'upcoming' | 'ongoing' | 'completed';

export type ProjectCategory = 
  | 'education' 
  | 'healthcare' 
  | 'disaster-relief' 
  | 'winter-warmth' 
  | 'clean-water' 
  | 'orphan-care' 
  | 'food-support';

export interface Project {
  id: string;
  title: string;
  titleBn: string;
  slug: string;
  shortDescription: string;
  shortDescriptionBn: string;
  fullDescription: string;
  fullDescriptionBn: string;
  image: string;
  status: ProjectStatus;
  category: ProjectCategory;
  startDate: string;
  endDate?: string;
  expectedDate?: string;
  location: string;
  locationBn: string;
  targetAmount: number;
  raisedAmount: number;
  featured?: boolean;
}

export interface BloodDonor {
  id: string;
  fullName: string;
  fullNameBn?: string;
  phone: string;
  email?: string;
  bloodGroup: BloodGroup;
  district: string;
  districtBn?: string;
  upazila: string;
  upazilaBn?: string;
  lastDonationDate?: string; // YYYY-MM-DD
  isAvailable: boolean;
  totalDonations?: number;
  consentAgreed: boolean;
  registeredAt: string;
  verified?: boolean;
}

export interface Member {
  id: string;
  name: string;
  nameBn: string;
  designation: string;
  designationBn: string;
  role: 'executive' | 'advisor' | 'coordinator' | 'volunteer';
  bio: string;
  bioBn: string;
  image: string;
  email?: string;
  phone?: string;
  joinDate: string;
  socialLinks?: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface DonationAccount {
  id: string;
  method: 'bKash' | 'Nagad' | 'Rocket' | 'Bank';
  name: string;
  nameBn: string;
  accountNumber: string;
  accountType: 'Personal' | 'Merchant' | 'Agent' | 'Current' | 'Savings';
  accountTypeBn: string;
  instructions: string;
  instructionsBn: string;
  iconColor: string;
  qrCodeUrl?: string;
  bankDetails?: {
    bankName: string;
    bankNameBn: string;
    branchName: string;
    branchNameBn: string;
    routingNumber: string;
    accountHolder: string;
  };
}

export interface DonationSubmission {
  id: string;
  donorName: string;
  donorPhone: string;
  donorEmail?: string;
  amount: number;
  method: string;
  transactionId: string;
  projectId?: string;
  projectTitle?: string;
  isAnonymous: boolean;
  notes?: string;
  status: 'pending' | 'verified' | 'rejected';
  date: string;
}

export interface SiteSettings {
  foundationName: string;
  foundationNameBn: string;
  logoUrl?: string;
  tagline: string;
  taglineBn: string;
  description: string;
  descriptionBn: string;
  emergencyHotline: string;
  phone: string;
  email: string;
  address: string;
  addressBn: string;
  registrationNumber: string;
  establishedYear: string;
  socialLinks: {
    facebook: string;
    youtube?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
  stats: {
    livesImpacted: number;
    bloodUnitsSupplied: number;
    activeVolunteers: number;
    projectsCompleted: number;
  };
}
