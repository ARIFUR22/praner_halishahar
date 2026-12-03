import React, { useState } from 'react';
import { 
  Droplet, 
  Search, 
  MapPin, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  UserPlus, 
  Filter, 
  CheckCircle2, 
  AlertTriangle,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BloodGroupBadge, Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { BloodDonor, BloodGroup } from '../../types';

const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const BANGLADESH_DISTRICTS = [
  'All Districts',
  'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 
  'Barisal', 'Rangpur', 'Mymensingh', 'Comilla', 'Bogura', 
  'Gazipur', 'Narayanganj', 'Cox\'s Bazar', 'Feni', 'Tangail'
];

export const BloodDonorsView: React.FC = () => {
  const { 
    donors, 
    language, 
    t, 
    settings,
    setIsDonorRegisterModalOpen 
  } = useApp();

  // Filters
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');
  const [upazilaSearch, setUpazilaSearch] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);

  // Privacy Protection Contact Modal State
  const [contactModalDonor, setContactModalDonor] = useState<BloodDonor | null>(null);
  const [disclaimerConfirmed, setDisclaimerConfirmed] = useState(false);
  const [copiedHotline, setCopiedHotline] = useState(false);

  // Filter Logic
  const filteredDonors = donors.filter((donor) => {
    const matchesGroup = selectedGroup === 'all' || donor.bloodGroup === selectedGroup;
    const matchesDistrict = selectedDistrict === 'All Districts' || donor.district === selectedDistrict;
    const matchesUpazila = !upazilaSearch.trim() || 
      donor.upazila.toLowerCase().includes(upazilaSearch.toLowerCase()) ||
      donor.district.toLowerCase().includes(upazilaSearch.toLowerCase());
    const matchesAvailability = !availableOnly || donor.isAvailable;

    return matchesGroup && matchesDistrict && matchesUpazila && matchesAvailability;
  });

  const handleOpenContact = (donor: BloodDonor) => {
    setContactModalDonor(donor);
    setDisclaimerConfirmed(false);
  };

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl space-y-4 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wide">
              <Droplet className="w-3.5 h-3.5 fill-white" />
              <span>{t.bloodDonorHub}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
              {language === 'bn' ? 'জরুরি রক্তদাতা অনুসন্ধান ও সেবা' : 'Find Emergency Voluntary Blood Donors'}
            </h1>

            <p className="text-red-100 text-sm sm:text-base leading-relaxed">
              {t.bloodDonorHubDesc}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                size="md"
                icon={<UserPlus className="w-4 h-4 text-[#087F5B]" />}
                onClick={() => setIsDonorRegisterModalOpen(true)}
                className="bg-white hover:bg-red-50 text-red-700 font-bold border-none"
              >
                {t.registerAsDonor}
              </Button>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls Card */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            <Filter className="w-4 h-4 text-red-600" />
            <span>{language === 'bn' ? 'ফিল্টার ও অনুসন্ধান' : 'Filter & Search Donors'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Blood Group */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.selectBloodGroup}
              </label>
              <select
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                <option value="all">{t.allBloodGroups}</option>
                {BLOOD_GROUPS.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.selectDistrict}
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                {BANGLADESH_DISTRICTS.map(d => (
                  <option key={d} value={d}>
                    {d === 'All Districts' ? t.allDistricts : d}
                  </option>
                ))}
              </select>
            </div>

            {/* Upazila / Area Search */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.upazilaOrArea}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. Mirpur, Dhanmondi"
                  value={upazilaSearch}
                  onChange={(e) => setUpazilaSearch(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                />
              </div>
            </div>

            {/* Availability Checkbox Filter */}
            <div className="flex items-end">
              <label className="w-full flex items-center gap-2 p-2.5 rounded-xl border border-gray-200 bg-gray-50/60 hover:bg-gray-100 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                />
                <span className="text-xs font-semibold text-gray-800">
                  {t.availableOnly}
                </span>
              </label>
            </div>

          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-500">
            <span>
              {language === 'bn' ? 'ফলাফল:' : 'Results:'} <strong className="text-gray-900 font-bold">{filteredDonors.length}</strong> {t.donorsFound}
            </span>
            {(selectedGroup !== 'all' || selectedDistrict !== 'All Districts' || upazilaSearch || availableOnly) && (
              <button
                onClick={() => {
                  setSelectedGroup('all');
                  setSelectedDistrict('All Districts');
                  setUpazilaSearch('');
                  setAvailableOnly(false);
                }}
                className="text-red-600 hover:text-red-700 font-semibold cursor-pointer"
              >
                {language === 'bn' ? 'সব ফিল্টার মুছুন' : 'Clear Filters'}
              </button>
            )}
          </div>
        </div>

        {/* Donors Cards Grid */}
        {filteredDonors.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200/80 p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto">
              <Droplet className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">
              {language === 'bn' ? 'কোনো রক্তদাতা পাওয়া যায়নি' : 'No Donors Found'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              {t.noDonorsFound}
            </p>
            <Button
              variant="primary"
              size="md"
              icon={<UserPlus className="w-4 h-4" />}
              onClick={() => setIsDonorRegisterModalOpen(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              {t.registerAsDonor}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor) => {
              const isBangla = language === 'bn';
              const name = isBangla && donor.fullNameBn ? donor.fullNameBn : donor.fullName;
              const districtName = isBangla && donor.districtBn ? donor.districtBn : donor.district;
              const upazilaName = isBangla && donor.upazilaBn ? donor.upazilaBn : donor.upazila;

              return (
                <div
                  key={donor.id}
                  className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:border-red-200"
                >
                  <div className="space-y-4">
                    {/* Card Top: Blood Badge & Status */}
                    <div className="flex items-center justify-between">
                      <BloodGroupBadge group={donor.bloodGroup} size="md" />
                      
                      {donor.isAvailable ? (
                        <Badge variant="success" size="sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          {t.availableForDonation}
                        </Badge>
                      ) : (
                        <Badge variant="warning" size="sm">
                          {t.recentlyDonated}
                        </Badge>
                      )}
                    </div>

                    {/* Donor Details */}
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {name}
                      </h3>
                      
                      <div className="mt-2 space-y-1.5 text-xs text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{upazilaName}, {districtName}</span>
                        </div>

                        {donor.lastDonationDate && (
                          <div className="flex items-center gap-1.5 text-gray-500">
                            <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <span>{t.lastDonated}: {donor.lastDonationDate}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Privacy-Protected Contact Action */}
                  <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      {language === 'bn' ? 'যাচাইকৃত রক্তদাতা' : 'Verified Volunteer'}
                    </span>

                    <Button
                      variant="outline"
                      size="sm"
                      icon={<Phone className="w-3.5 h-3.5 text-red-600" />}
                      onClick={() => handleOpenContact(donor)}
                      className="border-red-200 hover:border-red-500 hover:bg-red-50 text-red-700"
                    >
                      {t.contactDonor}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Privacy-Shielded Contact Reveal Modal */}
      {contactModalDonor && (
        <Modal
          isOpen={true}
          onClose={() => setContactModalDonor(null)}
          title={t.requestBloodEmergency}
          subtitle={`${contactModalDonor.fullName} (${contactModalDonor.bloodGroup})`}
          maxWidth="md"
        >
          <div className="space-y-5">
            {/* Warning & Privacy Note */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 leading-relaxed space-y-1">
                <span className="font-bold block">{t.privacyNoticeTitle}</span>
                <p>{t.privacyNoticeDesc}</p>
              </div>
            </div>

            {/* Donor Info Summary */}
            <div className="bg-gray-50 p-4 rounded-2xl text-xs space-y-2 border border-gray-200/80">
              <div className="flex justify-between">
                <span className="text-gray-500">{t.fullName}:</span>
                <span className="font-bold text-gray-900">{contactModalDonor.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">{t.selectBloodGroup}:</span>
                <span className="font-bold text-red-600">{contactModalDonor.bloodGroup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">{language === 'bn' ? 'অবস্থান' : 'Location'}:</span>
                <span className="font-semibold text-gray-800">{contactModalDonor.upazila}, {contactModalDonor.district}</span>
              </div>
            </div>

            {/* Disclaimer Checkbox */}
            {!disclaimerConfirmed ? (
              <div className="space-y-4 pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={disclaimerConfirmed}
                    onChange={(e) => setDisclaimerConfirmed(e.target.checked)}
                    className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500 mt-0.5"
                  />
                  <span className="text-xs font-semibold text-gray-700 leading-snug">
                    {t.recipientDisclaimer}
                  </span>
                </label>

                <p className="text-[11px] text-gray-500 italic">
                  {language === 'bn'
                    ? 'সম্মতি প্রদান করলে ফাউন্ডেশন অ্যাডমিনের জরুরি যোগাযোগ নম্বর প্রদর্শিত হবে। রক্তদাতার ব্যক্তিগত নম্বর গোপন রাখা হয়েছে।'
                    : 'Once confirmed, our Admin Emergency Contact Number will be displayed. Donor personal phone numbers remain strictly private.'}
                </p>
              </div>
            ) : (
              /* Admin-Only Emergency Contact Information */
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center space-y-3 animate-fadeIn">
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  {language === 'bn' ? 'জরুরি যোগাযোগ নম্বর (শুধুমাত্র অ্যাডমিন)' : 'Emergency Contact Number (Admin Only)'}
                </div>
                
                <div className="text-2xl font-mono font-black text-gray-900 tracking-wider">
                  {settings.emergencyHotline}
                </div>

                <p className="text-[11px] text-emerald-800">
                  {language === 'bn'
                    ? `রক্তদাতা "${contactModalDonor.fullName}" (${contactModalDonor.bloodGroup}) এর সাথে যোগাযোগ করতে অ্যাডমিনকে কল করুন।`
                    : `Call the foundation admin to coordinate with donor "${contactModalDonor.fullName}" (${contactModalDonor.bloodGroup}).`}
                </p>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <a
                    href={`tel:${settings.emergencyHotline}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{language === 'bn' ? 'অ্যাডমিনকে কল করুন' : 'Call Admin'}</span>
                  </a>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(settings.emergencyHotline);
                      setCopiedHotline(true);
                      setTimeout(() => setCopiedHotline(false), 2000);
                    }}
                  >
                    {copiedHotline
                      ? (language === 'bn' ? 'কপি হয়েছে' : 'Copied!')
                      : (language === 'bn' ? 'নম্বর কপি করুন' : 'Copy')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

    </div>
  );
};
