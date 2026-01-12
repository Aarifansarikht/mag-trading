
import React from 'react';
import Link from 'next/link';
import { MoveUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-brand-navy pt-24 lg:pt-40 pb-12 transition-colors">
      <div className="container mx-auto px-6">
        <div className="mb-20 lg:mb-32 overflow-hidden">
           <h2 className="text-[10vw] font-display font-black leading-none text-brand-navy dark:text-white tracking-tighter opacity-10 uppercase pointer-events-none whitespace-nowrap">
             MAG STEEL GROUP
           </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 lg:mb-40">
          <div className="lg:col-span-6">
            <h4 className="text-brand-green font-display font-bold text-xs tracking-[0.4em] uppercase mb-10 italic">Contact</h4>
            <div className="space-y-10">
              <div className="group">
                <p className="text-gray-500 uppercase text-[10px] font-black tracking-widest mb-3">Email inquiries</p>
                <a href="mailto:info@magtrading.com" className="text-3xl md:text-5xl lg:text-6xl font-display font-bold dark:text-white text-brand-navy hover:text-brand-green transition-colors leading-none tracking-tighter">
                  info@magtrading.com
                </a>
              </div>
              <div className="group">
                <p className="text-gray-500 uppercase text-[10px] font-black tracking-widest mb-3">Phone Support</p>
                <a href="tel:+97444440000" className="text-3xl md:text-5xl lg:text-6xl font-display font-bold dark:text-white text-brand-navy hover:text-brand-green transition-colors leading-none tracking-tighter">
                  +974 4444 0000
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
             <h4 className="text-brand-green font-display font-bold text-xs tracking-[0.4em] uppercase mb-10 italic">Office</h4>
             <div className="text-xl font-light text-gray-600 dark:text-gray-400 leading-relaxed space-y-8">
               <p>
                 Industrial Area, Street 24<br />
                 Doha, Qatar
               </p>
               <p>
                 Jebel Ali Industrial Area 1<br />
                 Dubai, UAE
               </p>
             </div>
          </div>

          <div className="lg:col-span-3">
             <h4 className="text-brand-green font-display font-bold text-xs tracking-[0.4em] uppercase mb-10 italic">Social</h4>
             <div className="flex flex-col space-y-5">
               {['LinkedIn', 'Instagram', 'Twitter', 'Facebook'].map((social) => (
                 <a key={social} href="#" className="flex items-center space-x-3 text-xl lg:text-2xl font-display font-bold dark:text-white text-brand-navy hover:text-brand-green transition-colors group">
                    <span>{social}</span>
                    <MoveUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </a>
               ))}
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-center md:text-left">
             <div className="flex flex-col">
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">&copy; 2024 MAG STEEL GROUP</p>
               <p className="text-[10px] font-medium text-brand-green mt-1 tracking-widest" dir="rtl">ماج ستيل جروب</p>
             </div>
             <Link href="/privacy" className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 hover:text-brand-green transition-colors">Privacy Policy</Link>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 italic text-center md:text-right">
             Engineering the future with <span className="text-brand-green">Extreme Precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
