import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-center text-center text-white px-4">
        <span className="text-rose-200 tracking-[0.3em] text-sm md:text-base uppercase mb-6 animate-fade-in-up">
          New Collection 2024
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight animate-fade-in-up delay-100">
          Eternal Glow
        </h1>
        <p className="text-lg md:text-xl text-stone-100 max-w-2xl mb-10 font-light leading-relaxed animate-fade-in-up delay-200">
          피부 본연의 빛을 깨우는 루미에르만의 독자적인 포뮬러.<br className="hidden md:block"/>
          자연에서 찾은 해답으로 당신의 시간을 되돌립니다.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
          <Link 
            to="/shop" 
            className="group px-8 py-4 bg-white text-stone-900 hover:bg-rose-50 transition-colors duration-300 tracking-widest text-sm font-medium flex items-center justify-center gap-2 min-w-[180px]"
          >
            SHOP NOW
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/advisor" 
            className="px-8 py-4 border border-white text-white hover:bg-white/10 transition-colors duration-300 tracking-widest text-sm font-medium min-w-[180px]"
          >
            SKIN ANALYSIS
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;