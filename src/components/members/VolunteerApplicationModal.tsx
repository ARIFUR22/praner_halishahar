import React, { useState } from 'react';
import { Heart, Check, Users, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface VolunteerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VolunteerApplicationModal: React.FC<VolunteerApplicationModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [profession, setProfession] = useState('');
  const [interestArea, setInterestArea] = useState('Blood Donation & Emergency Relief');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 2500);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={language === 'bn' ? 'স্বেচ্ছাসেবী হিসেবে যোগ দিন' : 'Join Our Volunteer Roster'}
      subtitle={language === 'bn' ? 'মানবতার সেবায় আপনার আগ্রহ ও সময় সমাজকে বদলে দিতে পারে।' : 'Share your time and compassion to uplift distressed communities.'}
      maxWidth="md"
    >
      {submitted ? (
        <div className="py-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#087F5B] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>
          <h4 className="text-xl font-bold text-gray-900">
            {language === 'bn' ? 'আবেদনটি সফলভাবে গৃহীত হয়েছে!' : 'Application Submitted!'}
          </h4>
          <p className="text-sm text-gray-600 max-w-sm mx-auto">
            {language === 'bn' 
              ? 'আমাদের টিম আপনার তথ্য পর্যালোচনা করে শিগগিরই আপনার সাথে যোগাযোগ করবে।' 
              : 'Our volunteer coordinator will review your profile and connect with you shortly.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              {t.yourName} *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Tanzim Rahman"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.yourPhone} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 018XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.emailAddress}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {language === 'bn' ? 'পেশা / শিক্ষাপ্রতিষ্ঠান' : 'Profession / University'}
              </label>
              <input
                type="text"
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
                placeholder="e.g. Student, Teacher, Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {language === 'bn' ? 'আগ্রহের ক্ষেত্র' : 'Area of Interest'}
              </label>
              <select
                value={interestArea}
                onChange={(e) => setInterestArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              >
                <option value="Blood Donation & Emergency Relief">{language === 'bn' ? 'রক্তদান ও জরুরি ত্রাণ' : 'Blood Donation & Relief'}</option>
                <option value="Healthcare & Medical Camps">{language === 'bn' ? 'স্বাস্থ্য ও মেডিকেল ক্যাম্প' : 'Healthcare & Camps'}</option>
                <option value="Education Support for Children">{language === 'bn' ? 'শিশু শিক্ষা সহায়তা' : 'Education Support'}</option>
                <option value="Media & Graphic Communication">{language === 'bn' ? 'মিডিয়া ও তথ্যপ্রযুক্তি' : 'Media & IT'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              {language === 'bn' ? 'সংক্ষিপ্ত বক্তব্য (যদি থাকে)' : 'Why do you want to join? (Optional)'}
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us a bit about your motivations..."
              className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              icon={<Heart className="w-4 h-4 fill-white" />}
            >
              {language === 'bn' ? 'আবেদন পাঠান' : 'Submit Application'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
