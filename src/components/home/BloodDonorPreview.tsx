import React from 'react';
import { Droplet, Search, UserPlus, Shield, HeartHandshake, PhoneCall } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const BloodDonorPreview: React.FC = () => {
  const { 
    donors, 
    language, 
    t, 
    settings,
    setCurrentPage, 
    setIsDonorRegisterModalOpen 
  } = useApp();

  const activeDonorsCount = donors.filter(d => d.isAvailable).length;

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-red-50/70 via-white to-rose-50/50 relative overflow-hidden">
      {/* Decorative Drop Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-red-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-white rounded-3xl border border-red-100 shadow-xl overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-bold tracking-wide">
                <Droplet className="w-4 h-4 fill-red-600 text-red-600 animate-pulse" />
                <span>{language === 'bn' ? 'জরুরি রক্তদাতা প্ল্যাটফর্ম' : 'Emergency Blood Helpline Network'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                {t.bloodSectionTitle}
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {t.bloodSectionSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Search className="w-5 h-5" />}
                  onClick={() => setCurrentPage('blood-donors')}
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-700 focus:ring-red-500/50"
                >
                  {t.findDonorNow}
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  icon={<UserPlus className="w-5 h-5 text-red-600" />}
                  onClick={() => setIsDonorRegisterModalOpen(true)}
                  className="w-full sm:w-auto border-red-200 hover:border-red-600 hover:text-red-700 text-gray-800"
                >
                  {t.registerAsDonor}
                </Button>
              </div>

              {/* Privacy badge */}
              <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-gray-500">
                <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {language === 'bn'
                    ? 'রক্তদাতাদের গোপনীয়তা সুরক্ষিত। স্প্যাম কল প্রতিরোধে বিশেষ নিরাপত্তা ফিল্টার।'
                    : 'Donor phone numbers are shielded against spam and commercial abuse.'}
                </span>
              </div>

            </div>

            {/* Right Side Stats & Quick Hotline Card */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl p-8 text-white shadow-xl text-center space-y-6 relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center mx-auto mb-4 border border-white/20">
                    <HeartHandshake className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs uppercase font-bold tracking-widest text-red-200 block mb-1">
                    {t.registeredDonorsCount}
                  </span>
                  <div className="text-5xl font-black tracking-tight text-white">
                    {donors.length}+
                  </div>
                  <p className="text-xs text-red-100 mt-2 font-medium">
                    {activeDonorsCount} {language === 'bn' ? 'জন রক্তদাতা বর্তমানে প্রস্তুত' : 'ready for instant dispatch'}
                  </p>
                </div>

                {/* Direct Dial Callout */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                  <span className="block text-xs font-semibold text-red-200 mb-1">
                    {language === 'bn' ? 'তাৎক্ষণিক ব্লাড সাপোর্ট হটলাইন' : 'Instant Emergency Dispatch'}
                  </span>
                  <a
                    href={`tel:${settings.emergencyHotline}`}
                    className="inline-flex items-center gap-2 text-xl font-bold font-mono tracking-wider text-white hover:text-amber-200 transition-colors"
                  >
                    <PhoneCall className="w-5 h-5 animate-bounce" />
                    <span>{settings.emergencyHotline}</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
