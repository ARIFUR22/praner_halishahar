import React from 'react';
import { 
  Heart, 
  ArrowRight, 
  Droplet, 
  Users, 
  CheckCircle, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  const { language, t, settings, setCurrentPage, setIsVolunteerModalOpen, setIsDonationModalOpen } = useApp();

  return (
    <div className="relative bg-gradient-to-b from-emerald-50/60 via-white to-slate-50 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#087F5B_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-28 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D8F3DC] border border-[#b7e4c7] text-[#087F5B] text-xs sm:text-sm font-semibold tracking-wide shadow-xs">
              <Sparkles className="w-4 h-4 text-[#087F5B]" />
              <span>{t.heroBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
              {language === 'bn' ? (
                <>
                  মানবতার সেবায় <span className="text-[#087F5B] underline decoration-[#F4A261] decoration-4">আমাদের অঙ্গীকার</span>, প্রতিটি জীবনে আশার আলো
                </>
              ) : (
                <>
                  Together We Build a <span className="text-[#087F5B]">Kinder, Healthier</span> & Supportive Society
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {language === 'bn' ? settings.descriptionBn : settings.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => setCurrentPage('projects')}
                className="w-full sm:w-auto"
              >
                {t.exploreProjects}
              </Button>

              <Button
                variant="outline"
                size="lg"
                icon={<Heart className="w-5 h-5 text-[#087F5B]" />}
                onClick={() => setIsVolunteerModalOpen(true)}
                className="w-full sm:w-auto border-gray-300 hover:border-[#087F5B]"
              >
                {t.becomeVolunteer}
              </Button>
            </div>

            {/* Emergency Blood Direct Link */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-700">
              <div className="flex items-center gap-2 bg-red-50 border border-red-200/80 px-3.5 py-2 rounded-xl">
                <Droplet className="w-4 h-4 text-red-600 fill-red-500 animate-pulse" />
                <span className="font-semibold text-red-900 text-xs sm:text-sm">
                  {language === 'bn' ? 'জরুরি রক্তের সন্ধান করছেন?' : 'Looking for Urgent Blood Donors?'}
                </span>
                <button
                  onClick={() => setCurrentPage('blood-donors')}
                  className="text-xs font-bold text-red-600 hover:text-red-700 underline cursor-pointer ml-1"
                >
                  {language === 'bn' ? 'এখানে খুঁজুন →' : 'Search Now →'}
                </button>
              </div>
            </div>

          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Back Accent Shape */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#087F5B]/20 to-[#F4A261]/20 rounded-3xl blur-xl -z-10" />

              {/* Main Photo Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80"
                  alt="Social Welfare Volunteers and Community Service"
                  className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay Card - Floating Impact */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                      {language === 'bn' ? 'আমাদের মূল লক্ষ্য' : 'Direct Field Impact'}
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {language === 'bn' ? '১০০% মানুষের কল্যাণে নিবেদিত' : '100% Dedicated to Humanitarian Welfare'}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsDonationModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#F4A261] hover:bg-[#E76F51] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    {t.donateNow}
                  </button>
                </div>
              </div>

              {/* Verified Ribbon Badge */}
              <div className="absolute -top-3 -right-3 bg-white px-3 py-1.5 rounded-xl shadow-md border border-gray-100 flex items-center gap-1.5 text-xs font-bold text-[#087F5B]">
                <CheckCircle className="w-4 h-4 fill-[#087F5B] text-white" />
                <span>Govt. Regd. NGO</span>
              </div>

            </div>
          </div>

        </div>

        {/* Live Impact Counters Section */}
        <div className="mt-16 pt-12 border-t border-gray-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:border-[#087F5B]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#087F5B] flex items-center justify-center mx-auto mb-3">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {settings.stats.livesImpacted.toLocaleString()}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {t.livesImpacted}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:border-red-200 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
                <Droplet className="w-5 h-5 fill-red-500" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {settings.stats.bloodUnitsSupplied.toLocaleString()}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {t.bloodUnitsDonated}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:border-[#087F5B]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-5 h-5 fill-teal-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {settings.stats.activeVolunteers.toLocaleString()}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {t.activeVolunteers}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:border-amber-200 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {settings.stats.projectsCompleted}+
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {t.projectsCompleted}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
