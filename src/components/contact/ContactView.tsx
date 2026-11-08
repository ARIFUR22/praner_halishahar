import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Check, 
  Clock, 
  Droplet,
  ExternalLink 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const ContactView: React.FC = () => {
  const { language, t, settings } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    }, 3000);
  };

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase">
            <Phone className="w-3.5 h-3.5" />
            <span>{t.contactUs}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            {language === 'bn' ? 'আমাদের সাথে যোগাযোগ করুন' : 'Get in Touch With Our Team'}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Contact Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* 24/7 Blood Hotline Box */}
            <div className="bg-gradient-to-br from-red-600 to-rose-700 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-red-200">
                <Droplet className="w-4 h-4 fill-white text-white" />
                <span>{t.emergencyCall}</span>
              </div>
              <div className="text-2xl sm:text-3xl font-mono font-bold tracking-wider">
                <a href={`tel:${settings.emergencyHotline}`} className="hover:underline">
                  {settings.emergencyHotline}
                </a>
              </div>
              <p className="text-xs text-red-100">
                {language === 'bn' 
                  ? 'জরুরি রক্তের চাহিদা ও তাৎক্ষণিক সহায়তার জন্য দিনে-রাতে যেকোনো সময় যোগাযোগ করুন।' 
                  : 'Available 24 hours a day, 7 days a week for immediate medical and blood requests.'}
              </p>
            </div>

            {/* Office Address */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#087F5B] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  {t.officeAddress}
                </span>
                <p className="text-sm font-semibold text-gray-900 mt-1">
                  {language === 'bn' ? settings.addressBn : settings.address}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Sunday - Thursday: 9:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* General Phone & Email */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-100 text-[#087F5B] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-500 block">General Inquiries</span>
                  <a href={`tel:${settings.phone}`} className="text-sm font-bold text-gray-900 hover:text-[#087F5B]">
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-gray-100 text-[#087F5B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-500 block">{t.emailUs}</span>
                  <a href={`mailto:${settings.email}`} className="text-sm font-bold text-gray-900 hover:text-[#087F5B]">
                    {settings.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-gray-200/80 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {t.sendMessage}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-6">
              {language === 'bn' 
                ? 'যেকোনো পরামর্শ, অনুদান বা অংশীদারিত্ব সংক্রান্ত বিষয়ে নিচে মেসেজ পাঠান।' 
                : 'Send us your inquiries, partnership requests, or questions.'}
            </p>

            {submitted ? (
              <div className="py-12 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#087F5B] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-lg font-bold text-gray-900">
                  {language === 'bn' ? 'বার্তাটি সফলভাবে পাঠানো হয়েছে!' : 'Message Dispatched!'}
                </h4>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-sm mx-auto">
                  {t.messageSentSuccess}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t.yourName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mahfuzur Rahman"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t.yourPhone}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t.emailAddress} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t.messageSubject}
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Project Partnership, Donation Query"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    {t.yourMessage} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    icon={<Send className="w-4 h-4" />}
                  >
                    {t.sendButton}
                  </Button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
