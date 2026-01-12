
import React from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const AboutBrief: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-brand-navy font-display font-bold text-3xl flex items-center">
              <span className="w-2 h-2 bg-brand-gold rounded-full mr-3"></span>
              25 Years of Expertise in the Steel Industry
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              MAG Group is a leading name in the regional industrial landscape, bringing over two decades of technical experience to every project. We specialize in producing high-grade structural pipes and customized drainage solutions that meet international standards.
            </p>
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#F8F9FA] rounded-2xl flex items-center justify-center">
                  <span className="text-brand-gold font-bold text-2xl">IF</span>
                </div>
              </div>
              <div>
                <p className="text-brand-navy font-bold mb-1 italic text-lg">From experience to industrial production</p>
                <p className="text-gray-500 text-sm">
                  With more than 14 specialized production lines, we have stepped into a new era of manufacturing efficiency and project-based customization.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-6 py-3 bg-brand-navy text-white font-bold rounded-lg flex items-center space-x-2">
                <span>Company Profile</span>
                <ChevronRight size={18} />
              </button>
              <button className="px-6 py-3 border border-gray-200 text-brand-navy font-bold rounded-lg hover:bg-gray-50 transition-all">
                Our Areas of Activity
              </button>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="relative rounded-[3rem] overflow-hidden aspect-square border-[16px] border-[#F8F9FA]">
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover"
                alt="Steel Manufacturing"
              />
              <div className="absolute inset-0 bg-brand-navy/10"></div>
            </div>
            {/* Round Badge Decor */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-[#F8F9FA] p-2">
               <div className="w-full h-full rounded-full border border-dashed border-brand-gold/30 flex items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-brand-gold uppercase tracking-tighter">Premium Steel<br/>Standard</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrief;
