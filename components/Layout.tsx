
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Church, MapPin, Phone } from 'lucide-react';

const navItems = [
  { label: '교회소개', to: '/' },
  { label: '예배안내', to: '/worship' },
  { label: '찬양과 말씀', to: '/praise-sermon' },
  { label: '선교와 비전', to: '/vision' },
  { label: '상담과 기도', to: '/counseling' },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Church className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold tracking-tight text-slate-800">예수사랑교회</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">예수사랑교회</h3>
          <p className="text-sm leading-relaxed">
            하나님의 사랑이 가득한 공동체,<br />
            말씀과 성령의 은혜로 세상을 변화시키는 교회입니다.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">연락처 및 위치</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>대한민국 인천광역시 계양구 계산시장길 30 (계산동 954-6)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>010-8882-2033</span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">주요 예배 시간</h4>
          <ul className="text-sm space-y-1">
            <li>주일 1부 예배: 오전 10:50(대예배)</li>
            <li>주일 2부 예배: 오후 13:50</li>
            <li>수요 예배: 오후 19:50</li>
            <li>금요 영성 집회: 오후 19:50</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
        2026. Jesus Love Church.
      </div>
    </footer>
  );
};
