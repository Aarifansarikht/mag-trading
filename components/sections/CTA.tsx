
import React from 'react';
import { PhoneCall, Mail, MessageSquare } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-16 bg-white dark:bg-brand-navy transition-colors">
      <div className="container mx-auto px-6">
        <div className="bg-brand-navy dark:bg-brand-deep  p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 bg-brand-green/10  flex items-center justify-center mb-8">
              <PhoneCall className="text-brand-green" size={28} />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Ready for Your <span className="text-brand-green">Next Project?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
              Our engineering specialists are ready to provide technical consultation and register your bulk orders across the GCC.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="px-10 py-4 bg-brand-green text-white font-bold  hover:bg-brand-green-light transition-all shadow-xl flex items-center space-x-2">
                <MessageSquare size={18} />
                <span>REQUEST QUOTATION</span>
              </button>
              <button className="px-10 py-4 glass-pill border-white/10 text-white font-bold  hover:bg-white/10 transition-all flex items-center space-x-2">
                <Mail size={18} />
                <span>EMAIL ENQUIRY</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
