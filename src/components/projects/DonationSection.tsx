import React, { useState } from 'react';
import { 
  Check, 
  Copy, 
  CreditCard, 
  Send, 
  ShieldCheck, 
  AlertCircle,
  Building,
  Smartphone
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

interface DonationSectionProps {
  projectId?: string;
  projectTitle?: string;
  onSuccess?: () => void;
}

export const DonationSection: React.FC<DonationSectionProps> = ({ 
  projectId, 
  projectTitle,
  onSuccess 
}) => {
  const { 
    language, 
    t, 
    donationAccounts, 
    submitDonation, 
    projects 
  } = useApp();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Submission Form State
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState(donationAccounts[0]?.name || 'bKash');
  const [transactionId, setTransactionId] = useState('');
  const [selectedProjId, setSelectedProjId] = useState(projectId || (projects[0]?.id || ''));
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  const handleSubmitSlip = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!donorName.trim() || !donorPhone.trim() || !amount || !transactionId.trim()) {
      setErrorMessage(language === 'bn' ? 'অনুগ্রহ করে সকল আবশ্যক তথ্য পূরণ করুন।' : 'Please fill in all required fields.');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setErrorMessage(language === 'bn' ? 'সঠিক টাকার পরিমাণ লিখুন।' : 'Please enter a valid amount.');
      return;
    }

    const targetProject = projects.find(p => p.id === selectedProjId);

    submitDonation({
      donorName: donorName.trim(),
      donorPhone: donorPhone.trim(),
      amount: numericAmount,
      method: selectedMethod,
      transactionId: transactionId.trim().toUpperCase(),
      projectId: selectedProjId,
      projectTitle: targetProject ? (language === 'bn' ? targetProject.titleBn : targetProject.title) : projectTitle,
      isAnonymous,
    });

    setSubmitted(true);
    if (onSuccess) {
      setTimeout(onSuccess, 3000);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner: Verification Disclaimer */}
      <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <p className="font-bold mb-0.5">
            {language === 'bn' ? 'সরাসরি ও স্বচ্ছ অনুদান ব্যবস্থা' : 'Direct & Transparent Manual Donation'}
          </p>
          <p>
            {language === 'bn'
              ? 'নিচের যেকোন বিকাশ, নগদ, রকেট অথবা ব্যাংক অ্যাকাউন্টে অনুদান পাঠিয়ে ট্রানজেকশন আইডি দিয়ে নিশ্চিতকরণ ফরমটি সাবমিট করুন। আমাদের প্রশাসন যাচাই করে প্রাপ্তি নিশ্চিত করবে।'
              : 'Send funds manually via bKash, Nagad, Rocket, or direct Bank transfer. Then enter your Transaction ID below so our team can verify your contribution.'}
          </p>
        </div>
      </div>

      {/* Payment Accounts Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {donationAccounts.map((acc) => {
          const isCopied = copiedId === acc.id;
          const isBank = acc.method === 'Bank';

          return (
            <div
              key={acc.id}
              className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs hover:border-[#087F5B] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: acc.iconColor }}
                    >
                      {isBank ? <Building className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                    </div>
                    <span className="font-bold text-sm text-gray-900">
                      {language === 'bn' ? acc.nameBn : acc.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                    {language === 'bn' ? acc.accountTypeBn : acc.accountType}
                  </span>
                </div>

                {/* Account Number Box */}
                <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-3 flex items-center justify-between mb-3">
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
                      {isBank ? (language === 'bn' ? 'হিসাব নম্বর' : 'Account No.') : (language === 'bn' ? 'মোবাইল নম্বর' : 'Number')}
                    </span>
                    <span className="font-mono font-bold text-base text-gray-900 tracking-wider">
                      {acc.accountNumber}
                    </span>
                  </div>
                  <Button
                    variant={isCopied ? 'secondary' : 'outline'}
                    size="sm"
                    icon={isCopied ? <Check className="w-3.5 h-3.5 text-[#087F5B]" /> : <Copy className="w-3.5 h-3.5" />}
                    onClick={() => handleCopy(acc.id, acc.accountNumber.replace(/-/g, '').replace(/\s+/g, ''))}
                  >
                    {isCopied ? t.numberCopied : t.copyNumber}
                  </Button>
                </div>

                {/* Bank extra details if applicable */}
                {isBank && acc.bankDetails && (
                  <div className="text-xs text-gray-600 space-y-1 mb-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                    <p><span className="font-semibold">{language === 'bn' ? 'ব্যাংক:' : 'Bank:'}</span> {language === 'bn' ? acc.bankDetails.bankNameBn : acc.bankDetails.bankName}</p>
                    <p><span className="font-semibold">{language === 'bn' ? 'শাখা:' : 'Branch:'}</span> {language === 'bn' ? acc.bankDetails.branchNameBn : acc.bankDetails.branchName}</p>
                    <p><span className="font-semibold">{language === 'bn' ? 'রাউটিং:' : 'Routing:'}</span> {acc.bankDetails.routingNumber}</p>
                    <p><span className="font-semibold">{language === 'bn' ? 'অ্যাকাউন্ট হোল্ডার:' : 'Holder:'}</span> {acc.bankDetails.accountHolder}</p>
                  </div>
                )}

                <p className="text-xs text-gray-500 leading-relaxed italic">
                  {language === 'bn' ? acc.instructionsBn : acc.instructions}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Donation Confirmation Form */}
      <div className="bg-slate-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-[#087F5B] uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>{language === 'bn' ? 'স্বচ্ছতা ও নিশ্চয়তা' : 'Verification Form'}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">
            {t.reportDonation}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            {t.reportDonationDesc}
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-[#087F5B]">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h4 className="font-bold text-base">
              {language === 'bn' ? 'আপনার অনুদানের তথ্য সফলভাবে জমা হয়েছে!' : 'Contribution Details Received!'}
            </h4>
            <p className="text-xs sm:text-sm max-w-md mx-auto text-emerald-700">
              {t.donationSuccessNotice}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmitSlip} className="space-y-4">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t.yourName} *
                </label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="e.g. Abdullah Al Mamun"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t.yourPhone} *
                </label>
                <input
                  type="tel"
                  required
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  placeholder="e.g. 017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t.amountInBdt} *
                </label>
                <input
                  type="number"
                  min="50"
                  step="50"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {language === 'bn' ? 'পেমেন্ট মেথড' : 'Payment Method'}
                </label>
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
                >
                  {donationAccounts.map(a => (
                    <option key={a.id} value={a.name}>
                      {language === 'bn' ? a.nameBn : a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {t.transactionId} *
                </label>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. 9J8A23KX..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {language === 'bn' ? 'প্রকল্প নির্বাচন' : 'Target Project'}
              </label>
              <select
                value={selectedProjId}
                onChange={(e) => setSelectedProjId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>
                    {language === 'bn' ? p.titleBn : p.title} ({p.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="isAnonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4 rounded text-[#087F5B] focus:ring-[#087F5B] border-gray-300 cursor-pointer"
              />
              <label htmlFor="isAnonymous" className="text-xs text-gray-600 cursor-pointer select-none">
                {t.isAnonymous}
              </label>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                fullWidth
                size="lg"
                icon={<Send className="w-4 h-4" />}
              >
                {t.submitDonationSlip}
              </Button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
};
