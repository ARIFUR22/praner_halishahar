import React from 'react';
import { 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Droplet, 
  ShieldCheck, 
  ArrowRight,
  ExternalLink 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { language, t, settings, setCurrentPage, setIsDonationModalOpen } = useApp();

  return (
    <footer className="bg-slate-900 text-gray-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <div className="h-12 rounded-xl overflow-hidden shadow-md border border-slate-700 bg-[#0d1b2a] shrink-0">
                  <img
                    src={settings.logoUrl}
                    alt={language === 'bn' ? settings.foundationNameBn : settings.foundationName}
                    className="h-full w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-[#087F5B] flex items-center justify-center text-white shadow-md">
                  <Heart className="w-5 h-5 fill-white text-white" />
                </div>
              )}
              <span className="text-lg font-bold text-white tracking-wide">
                {language === 'bn' ? settings.foundationNameBn : settings.foundationName}
              </span>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              {language === 'bn' ? settings.descriptionBn : settings.description}
            </p>

            <div className="pt-1 text-xs text-emerald-400 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#087F5B]" />
              <span>Reg: {settings.registrationNumber} (Est. {settings.establishedYear})</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
              {t.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-gray-400 hover:translate-x-1 duration-150"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#087F5B]" />
                  {t.about}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('projects')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-gray-400 hover:translate-x-1 duration-150"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#087F5B]" />
                  {t.projects}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('blood-donors')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-red-400 hover:text-red-300 hover:translate-x-1 duration-150 font-medium"
                >
                  <Droplet className="w-3.5 h-3.5 fill-red-400" />
                  {t.bloodDonors}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('members')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-gray-400 hover:translate-x-1 duration-150"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#087F5B]" />
                  {t.members}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-gray-400 hover:translate-x-1 duration-150"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#087F5B]" />
                  {t.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Emergency */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F4A261]" />
              {t.contact}
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F4A261] shrink-0 mt-1" />
                <span>{language === 'bn' ? settings.addressBn : settings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#087F5B] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#087F5B] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </div>
              
              {/* Emergency Hotline highlight box */}
              <div className="mt-3 p-3 rounded-xl bg-red-950/40 border border-red-900/60 text-xs">
                <span className="block font-bold text-red-400 mb-0.5">
                  {language === 'bn' ? 'জরুরি রক্তের হটলাইন' : '24/7 Blood Hotline'}
                </span>
                <a href={`tel:${settings.emergencyHotline}`} className="text-white font-mono text-sm font-bold tracking-wider hover:underline">
                  {settings.emergencyHotline}
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Transparent Donations */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
              {t.donateNow}
            </h4>
            <p className="text-sm text-gray-400">
              {language === 'bn' 
                ? 'আপনার সামান্য অনুদানও পারে একটি অসহায় পরিবারের মুখে হাসি ফোটাতে। আমাদের সকল অনুদান সরাসরি ফিল্ডে খরচ হয়।' 
                : '100% transparent humanitarian assistance directly channeled to verified families on the ground.'}
            </p>
            
            <button
              onClick={() => setIsDonationModalOpen(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#087F5B] hover:bg-[#066549] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>{language === 'bn' ? 'বিকাশ / নগদ / ব্যাংকে দান করুন' : 'Donate via bKash / Nagad / Bank'}</span>
            </button>

            {/* Social Links */}
            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold block mb-2">
                {t.socialConnect}
              </span>
              <div className="flex items-center gap-2">
                <a 
                  href={settings.socialLinks.facebook} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#087F5B] text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  aria-label="Facebook"
                >
                  FB
                </a>
                <a 
                  href={settings.socialLinks.youtube} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  aria-label="YouTube"
                >
                  YT
                </a>
                <a 
                  href={settings.socialLinks.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  aria-label="LinkedIn"
                >
                  IN
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} {language === 'bn' ? settings.foundationNameBn : settings.foundationName}. {t.copyright}</p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage('admin')} 
              className="text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Access</span>
            </button>
            <span>•</span>
            <span>{t.disclaimer}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
