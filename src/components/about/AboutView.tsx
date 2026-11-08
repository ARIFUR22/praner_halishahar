import React from 'react';
import { 
  Heart, 
  Target, 
  Eye, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Award,
  Users2 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const AboutView: React.FC = () => {
  const { language, t, settings, setCurrentPage, setIsDonationModalOpen } = useApp();

  return (
    <div className="py-12 sm:py-16 bg-white min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D8F3DC] text-[#087F5B] text-xs font-bold tracking-wide">
            <Heart className="w-3.5 h-3.5 fill-[#087F5B]" />
            <span>{language === 'bn' ? 'আমাদের ইতিহাস ও লক্ষ্য' : 'Our Story & Purpose'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            {language === 'bn' ? settings.foundationNameBn : settings.foundationName}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {language === 'bn' ? settings.taglineBn : settings.tagline}
          </p>
        </div>

        {/* Featured Story Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 max-h-[440px]">
          <img
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80"
            alt="Community service volunteers in action"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
            <div className="text-white">
              <span className="text-xs uppercase font-bold tracking-widest text-emerald-300">
                {language === 'bn' ? '২০২০ সাল থেকে সেবায় নিয়োজিত' : 'Serving Humanity Since 2020'}
              </span>
              <p className="text-lg font-bold mt-1">
                {language === 'bn' ? 'অসহায়ের মুখে হাসি ফোটানোই আমাদের পরম তৃপ্তি।' : 'Restoring smiles and dignity to vulnerable households.'}
              </p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-emerald-50/60 border border-emerald-100 rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#087F5B] text-white flex items-center justify-center shadow-sm">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              {t.ourMission}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t.ourMissionDesc}
            </p>
          </div>

          <div className="bg-amber-50/60 border border-amber-100 rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F4A261] text-white flex items-center justify-center shadow-sm">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              {t.ourVision}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t.ourVisionDesc}
            </p>
          </div>
        </div>

        {/* Detailed Foundation Background */}
        <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <h2 className="text-2xl font-bold text-gray-900">
            {language === 'bn' ? 'সংগঠনের পটভূমি ও কাজের ক্ষেত্র' : 'Background & Operating Principles'}
          </h2>
          <p>
            {language === 'bn'
              ? '২০২০ সালে করোনা মহামারী ও উপকূলীয় ঘূর্ণিঝড়ের সময় কিছু উদ্যমী তরুণের হাত ধরে এই সংগঠনের সূচনা হয়। প্রত্যন্ত চরাঞ্চল এবং প্লাবিত এলাকাগুলোতে তাৎক্ষণিক খাদ্য, জরুরি ঔষধ এবং রক্তের সংকটে থাকা রোগীদের সেবায় আমাদের কার্যক্রম প্রতিনিয়ত সম্প্রসারিত হয়েছে।'
              : 'Founded in 2020 by a collective of passionate youth and professionals during the COVID-19 pandemic and coastal cyclone emergencies, our foundation was born from a singular pledge: to never let human suffering go unanswered when a helping hand can be extended.'}
          </p>
          <p>
            {language === 'bn'
              ? 'আমরা বিশ্বাস করি প্রতিটি মানুষ জন্মগতভাবে মর্যাদাবান। ত্রাণ কোনো অনুগ্রহ নয়, বরং তাদের ন্যায্য অধিকার। সেজন্য প্রতিটি অনুদান সরাসরি যাচাইকৃত ব্যক্তিদের কাছে পৌঁছে দেওয়া হয় এবং আমাদের বার্ষিক নিরীক্ষিত অডিট রিপোর্ট সকল শুভানুধ্যায়ীদের জন্য উন্মুক্ত রাখা হয়।'
              : 'We operate under a strict code of ethical stewardship. Every taka received is allocated with radical transparency. We believe dignity and respect are fundamental human rights, not concessions.'}
          </p>
        </div>

        {/* Legal & Governance Badges */}
        <div className="bg-slate-50 border border-gray-200/80 rounded-3xl p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#087F5B]" />
            <span>{language === 'bn' ? 'আইনগত নিবন্ধন ও প্রশাসনিক স্বীকৃতি' : 'Legal Compliance & Accreditation'}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
              <FileText className="w-6 h-6 text-[#087F5B] mb-2" />
              <span className="block text-xs font-semibold text-gray-500 uppercase">
                {language === 'bn' ? 'নিবন্ধন নম্বর' : 'Registration No.'}
              </span>
              <span className="text-sm font-bold text-gray-900 mt-1 block">
                {settings.registrationNumber}
              </span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
              <Award className="w-6 h-6 text-[#F4A261] mb-2" />
              <span className="block text-xs font-semibold text-gray-500 uppercase">
                {language === 'bn' ? 'প্রতিষ্ঠার সন' : 'Established'}
              </span>
              <span className="text-sm font-bold text-gray-900 mt-1 block">
                {settings.establishedYear} (Active 6+ Years)
              </span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
              <Users2 className="w-6 h-6 text-teal-600 mb-2" />
              <span className="block text-xs font-semibold text-gray-500 uppercase">
                {language === 'bn' ? 'কার্যপরিধি' : 'Jurisdiction'}
              </span>
              <span className="text-sm font-bold text-gray-900 mt-1 block">
                {language === 'bn' ? 'সারাদেশব্যাপী (৬৪ জেলা)' : 'Nationwide Bangladesh'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => setCurrentPage('projects')}
          >
            {t.exploreProjects}
          </Button>

          <Button
            variant="accent"
            size="lg"
            icon={<Heart className="w-5 h-5 fill-white" />}
            onClick={() => setIsDonationModalOpen(true)}
          >
            {t.donateNow}
          </Button>
        </div>

      </div>
    </div>
  );
};
