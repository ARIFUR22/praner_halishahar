import { DonationAccount } from '../types';

/**
 * Centralized Donation Accounts Configuration.
 * Edit account numbers and instructions here.
 * Anyone modifying these values updates all donation widgets across the app.
 */
export const defaultDonationAccounts: DonationAccount[] = [
  {
    id: 'bkash-1',
    method: 'bKash',
    name: 'bKash Merchant / Personal',
    nameBn: 'বিকাশ (মার্চেন্ট / পার্সোনাল)',
    accountNumber: '01712-345678',
    accountType: 'Merchant',
    accountTypeBn: 'মার্চেন্ট অ্যাকাউন্ট (পেমেন্ট)',
    instructions: 'Go to bKash App -> Make Payment / Send Money -> Enter number -> Add reference (e.g. PROJECT_NAME) -> Confirm PIN.',
    instructionsBn: 'বিকাশ অ্যাপে যান -> "পেমেন্ট" অথবা "সেন্ড মানি" অপশন সিলেক্ট করুন -> নম্বরটি লিখুন -> রেফারেন্সে প্রকল্পের নাম দিন -> পিন দিয়ে নিশ্চিত করুন।',
    iconColor: '#E2136E',
  },
  {
    id: 'nagad-1',
    method: 'Nagad',
    name: 'Nagad Merchant',
    nameBn: 'নগদ (মার্চেন্ট / পার্সোনাল)',
    accountNumber: '01819-000000',
    accountType: 'Merchant',
    accountTypeBn: 'মার্চেন্ট একাউন্ট (পেমেন্ট)',
    instructions: 'Nagad App -> Merchant Pay / Send Money -> Enter number -> Enter amount & Project Name as Reference -> Complete with PIN.',
    instructionsBn: 'নগদ অ্যাপে যান -> "মার্চেন্ট পে" অথবা "সেন্ড মানি" চাপুন -> নম্বর দিন -> টাকার পরিমাণ ও রেফারেন্সে প্রকল্পের নাম লিখুন -> পিন দিয়ে সম্পন্ন করুন।',
    iconColor: '#F7941D',
  },
  {
    id: 'rocket-1',
    method: 'Rocket',
    name: 'DBBL Rocket',
    nameBn: 'রকেট একাউন্ট',
    accountNumber: '01712-345678-4',
    accountType: 'Personal',
    accountTypeBn: 'পার্সোনাল একাউন্ট',
    instructions: 'Rocket App/USSD (*322#) -> Send Money -> Enter 12-digit number -> Confirm PIN.',
    instructionsBn: 'রকেট অ্যাপ অথবা *৩২২# ডায়াল করুন -> সেন্ড মানি সিলেক্ট করুন -> ১২ ডিজিটের নম্বরটি দিন -> পিন দিয়ে সম্পন্ন করুন।',
    iconColor: '#8C3494',
  },
  {
    id: 'bank-1',
    method: 'Bank',
    name: 'Bank Asia / Islami Bank',
    nameBn: 'ব্যাংক হিসাব (সরাসরি বা অনলাইন ট্রান্সফার)',
    accountNumber: '2050 1840 2001 9870',
    accountType: 'Current',
    accountTypeBn: 'কারেন্ট / চলতি হিসাব',
    instructions: 'Transfer via BEFTN, NPSB, RTGS or direct deposit. Mention project name in narration.',
    instructionsBn: 'BEFTN, NPSB, আরটিজিএস অথবা সরাসরি শাখায় জমা দিন। বিবরণে প্রজেক্টের নাম উল্লেখ করুন।',
    iconColor: '#087F5B',
    bankDetails: {
      bankName: 'Islami Bank Bangladesh Ltd.',
      bankNameBn: 'ইসলামী ব্যাংক বাংলাদেশ লিমিটেড',
      branchName: 'Dhanmondi Branch, Dhaka',
      branchNameBn: 'ধানমন্ডি শাখা, ঢাকা',
      routingNumber: '125271890',
      accountHolder: 'Alor Disha Social Welfare Foundation',
    }
  }
];
