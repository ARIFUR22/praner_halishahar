import React, { useState } from 'react';
import { Droplet, Check, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { BloodGroup } from '../../types';

const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const BANGLADESH_DISTRICTS = [
  'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 
  'Barisal', 'Rangpur', 'Mymensingh', 'Comilla', 'Bogura', 
  'Gazipur', 'Narayanganj', 'Cox\'s Bazar', 'Feni', 'Tangail', 
  'Jessore', 'Dinajpur', 'Kushtia', 'Pabna', 'Faridpur'
];

interface DonorRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonorRegisterModal: React.FC<DonorRegisterModalProps> = ({ isOpen, onClose }) => {
  const { language, t, registerDonor } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [district, setDistrict] = useState('Dhaka');
  const [upazila, setUpazila] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !phone.trim() || !district || !upazila.trim()) {
      setErrorMsg(language === 'bn' ? 'অনুগ্রহ করে সকল আবশ্যক তথ্য দিন।' : 'Please provide all required fields.');
      return;
    }

    if (!consentAgreed) {
      setErrorMsg(language === 'bn' ? 'আপনাকে শর্তাবলীতে সম্মতি প্রদান করতে হবে।' : 'You must agree to the consent terms.');
      return;
    }

    // Phone format check
    if (phone.trim().length < 10) {
      setErrorMsg(language === 'bn' ? 'সঠিক মোবাইল নম্বর প্রদান করুন।' : 'Please enter a valid phone number.');
      return;
    }

    registerDonor({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      bloodGroup,
      district,
      upazila: upazila.trim(),
      lastDonationDate: lastDonationDate || undefined,
      isAvailable,
      consentAgreed: true,
      totalDonations: 1,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      // Reset
      setFullName('');
      setPhone('');
      setEmail('');
      setUpazila('');
      setLastDonationDate('');
      setConsentAgreed(false);
    }, 2500);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.registerTitle}
      subtitle={t.registerDesc}
      maxWidth="lg"
    >
      {submitted ? (
        <div className="py-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#087F5B] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>
          <h4 className="text-xl font-bold text-gray-900">
            {language === 'bn' ? 'নিবন্ধন সফল হয়েছে!' : 'Successfully Registered!'}
          </h4>
          <p className="text-sm text-gray-600 max-w-sm mx-auto">
            {t.registrationSuccess}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.fullName} *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Shakil Hossain"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.phoneNumber} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 017XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.selectBloodGroup} *
              </label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                {BLOOD_GROUPS.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.districtLabel} *
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                {BANGLADESH_DISTRICTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.upazilaLabel} *
              </label>
              <input
                type="text"
                required
                value={upazila}
                onChange={(e) => setUpazila(e.target.value)}
                placeholder="e.g. Mirpur, Dhanmondi"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.lastDonationDate}
              </label>
              <input
                type="date"
                value={lastDonationDate}
                onChange={(e) => setLastDonationDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.emailAddress} ({language === 'bn' ? 'ঐচ্ছিক' : 'Optional'})
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>
          </div>

          {/* Availability Checkbox */}
          <div className="p-3 bg-red-50/60 border border-red-100 rounded-xl flex items-center gap-2">
            <input
              type="checkbox"
              id="isAvailableToggle"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
              className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500 cursor-pointer"
            />
            <label htmlFor="isAvailableToggle" className="text-xs font-semibold text-gray-800 cursor-pointer select-none">
              {t.availabilityStatus}
            </label>
          </div>

          {/* Privacy Consent Checkbox */}
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-start gap-2.5">
            <input
              type="checkbox"
              id="donorConsent"
              required
              checked={consentAgreed}
              onChange={(e) => setConsentAgreed(e.target.checked)}
              className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500 cursor-pointer mt-0.5"
            />
            <label htmlFor="donorConsent" className="text-xs text-gray-600 leading-relaxed cursor-pointer select-none">
              <span className="font-semibold text-gray-900 block mb-0.5">
                {language === 'bn' ? 'গোপনীয়তা ও ব্যবহারের শর্তাবলী' : 'Privacy & Consent Commitment'}
              </span>
              {t.consentAgreement}
            </label>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              className="bg-red-600 hover:bg-red-700 focus:ring-red-500/50"
              icon={<Droplet className="w-4 h-4 fill-white" />}
            >
              {t.registerSubmit}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
