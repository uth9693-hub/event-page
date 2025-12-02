import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-2xl text-stone-100 mb-6 tracking-widest">LUMIÈRE</h3>
            <p className="text-sm leading-relaxed mb-6">
              자연의 생명력과 현대 과학의 조화.<br/>
              시간이 흘러도 변치 않는<br/>
              당신만의 빛을 찾아드립니다.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-rose-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-rose-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-rose-300 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-stone-100 text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#/advisor" className="hover:text-white transition-colors">Skin Advisor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Sets</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-100 text-sm font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#/about" className="hover:text-white transition-colors">Brand Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-stone-100 text-sm font-bold uppercase tracking-widest mb-6">Customer Care</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li className="pt-4 text-xs text-stone-500">
                서울시 강남구 테헤란로 123<br/>
                Customer Center: 02-1234-5678<br/>
                Mon-Fri 09:00 - 18:00
              </li>
            </ul>
          </div>
          
        </div>
        <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs tracking-wide">
          &copy; {new Date().getFullYear()} LUMIÈRE COSMETICS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;