
import React, { useState } from 'react';
import { ArrowLeft, Check, Shield, Zap, TrendingUp, Star, Lock, ArrowRight } from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

interface VerificationPageProps {
  onBack: () => void;
  onSubscribe: (tier: 'blue' | 'gold') => void;
}

const VerificationPage: React.FC<VerificationPageProps> = ({ onBack, onSubscribe }) => {
  const [selectedTier, setSelectedTier] = useState<'blue' | 'gold'>('blue');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onSubscribe(selectedTier);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-atomic-text flex flex-col animate-in slide-in-from-bottom duration-500">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-5 py-4 flex items-center gap-4 border-b border-gray-50">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        <h1 className="text-xl font-bold">Get Verified</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-32">
        {/* Hero Section */}
        <div className="pt-10 pb-8 px-6 text-center bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-atomic/5 rounded-full blur-3xl -z-10" />
          
          <div className="flex justify-center mb-6 relative">
            <div className={`transition-all duration-500 transform ${selectedTier === 'gold' ? 'scale-110' : 'scale-90 opacity-50 blur-[2px]'}`}>
               <VerifiedBadge type="gold" size={100} />
            </div>
            <div className={`absolute transition-all duration-500 transform ${selectedTier === 'blue' ? 'scale-110 z-10' : 'scale-75 translate-x-24 -translate-y-4 opacity-50 blur-[2px]'}`}>
               <VerifiedBadge type="blue" size={100} />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold mb-3">Build Trust with <br/> Atomic Verification</h2>
          <p className="text-gray-500 font-medium max-w-xs mx-auto">
            Join the community of verified creators. Stand out, stay safe, and unlock exclusive tools.
          </p>
        </div>

        {/* Tier Selector */}
        <div className="px-5 mb-8">
          <div className="bg-gray-100 p-1.5 rounded-[24px] flex relative">
            <button 
              onClick={() => setSelectedTier('blue')}
              className={`flex-1 py-3 rounded-[20px] text-sm font-bold flex items-center justify-center gap-2 transition-all z-10 ${
                selectedTier === 'blue' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Atomic Blue
            </button>
            <button 
              onClick={() => setSelectedTier('gold')}
              className={`flex-1 py-3 rounded-[20px] text-sm font-bold flex items-center justify-center gap-2 transition-all z-10 ${
                selectedTier === 'gold' ? 'bg-black shadow-sm text-atomic' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Atomic Gold
            </button>
          </div>
        </div>

        {/* Benefits List */}
        <div className="px-6 space-y-6">
          <h3 className="text-lg font-bold text-gray-900">
            {selectedTier === 'gold' ? 'Premium Gold Benefits' : 'Standard Blue Benefits'}
          </h3>

          <div className="space-y-5">
            <BenefitItem 
              icon={<Shield size={24} className={selectedTier === 'gold' ? 'text-yellow-600' : 'text-blue-500'} />}
              title="Identity Protection"
              description="We actively monitor impersonation attempts to keep your identity safe."
            />
            <BenefitItem 
              icon={<TrendingUp size={24} className={selectedTier === 'gold' ? 'text-yellow-600' : 'text-blue-500'} />}
              title="Increased Visibility"
              description={selectedTier === 'gold' ? "Top priority in comments and search results." : "Higher ranking in search results."}
            />
             <BenefitItem 
              icon={<Zap size={24} className={selectedTier === 'gold' ? 'text-yellow-600' : 'text-blue-500'} />}
              title="Exclusive Features"
              description={selectedTier === 'gold' ? "Early access to beta features and 4K video uploads." : "Access to verified-only stickers."}
            />
            {selectedTier === 'gold' && (
               <BenefitItem 
                icon={<Star size={24} className="text-yellow-600" />}
                title="Direct Support"
                description="Get 24/7 priority support from real humans."
              />
            )}
          </div>
        </div>

        {/* Guidelines / Info */}
        <div className="px-6 mt-10">
           <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold flex items-center gap-2 mb-2">
                 <Lock size={16} /> Guidelines
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                To remain verified, you must adhere to our Community Guidelines and Terms of Service. 
                Verification entails submission of a government-issued ID.
              </p>
           </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-50 md:absolute z-30">
        <div className="flex items-center justify-between mb-3 px-1">
           <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-500">Total today</span>
              <span className="text-2xl font-black">{selectedTier === 'gold' ? '৳1,200' : '৳450'} <span className="text-sm font-medium text-gray-400">/mo</span></span>
           </div>
        </div>
        <button 
          onClick={handleSubscribe}
          disabled={isProcessing}
          className={`w-full py-4 rounded-[24px] font-extrabold text-lg shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
            selectedTier === 'gold' 
              ? 'bg-black text-atomic shadow-black/20' 
              : 'bg-blue-600 text-white shadow-blue-500/30'
          }`}
        >
          {isProcessing ? (
             <span className="animate-pulse">Processing...</span>
          ) : (
            <>Verify Now <ArrowRight size={20} strokeWidth={3} /></>
          )}
        </button>
        <p className="text-[10px] text-center text-gray-400 mt-3 font-medium">
          Cancel anytime in Settings.
        </p>
      </div>
    </div>
  );
};

const BenefitItem = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="flex gap-4 items-start">
    <div className="w-12 h-12 rounded-[18px] bg-gray-50 flex items-center justify-center flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-gray-900 text-base">{title}</h4>
      <p className="text-sm text-gray-500 leading-snug mt-0.5 font-medium">{description}</p>
    </div>
  </div>
);

export default VerificationPage;
