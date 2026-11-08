import React from 'react';
import { Target, Eye, ShieldCheck, CheckCircle2, HeartHandshake } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AboutSection: React.FC = () => {
  const { language, t, settings } = useApp();

  const objectives = [
    t.objective1,
    t.objective2,
    t.objective3,
    t.objective4,
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
            {language === 'bn' ? 'ফাউন্ডেশনের মূল দর্শন' : 'Core Principles & Values'}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
            {t.aboutFoundationTitle}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
            {language === 'bn' ? settings.descriptionBn : settings.description}
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* Mission */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:border-[#087F5B]/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#087F5B] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span>{t.ourMission}</span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {t.ourMissionDesc}
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:border-[#F4A261]/40 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-[#F4A261] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span>{t.ourVision}</span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {t.ourVisionDesc}
            </p>
          </div>

        </div>

        {/* Objectives Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#087F5B] text-white flex items-center justify-center shadow-xs">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              {t.ourObjectives}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {objectives.map((obj, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50/80 border border-gray-100"
              >
                <CheckCircle2 className="w-5 h-5 text-[#087F5B] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-gray-700 leading-snug">
                  {obj}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
