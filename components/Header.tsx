
import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="bg-indigo-600 text-white pt-12 pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 11h.01"/><path d="M19 11h.01"/><path d="M10 11h.01"/><path d="M7 11h.01"/><path d="M20 15c0 1.1-.9 2-2 2h-1c-.55 0-1 .45-1 1s.45 1 1 1h1c1.66 0 3-1.34 3-3s-1.34-3-3-3h-1c-.55 0-1 .45-1 1s.45 1 1 1h1c1.1 0 2 .9 2 2Z"/><path d="M4 15c0 1.1.9 2 2 2h1c.55 0 1 .45 1 1s-.45 1-1 1H6c-1.66 0-3-1.34-3-3s1.34-3 3-3h1c.55 0 1 .45 1 1s-.45 1-1 1H6c-1.1 0-2 .9-2 2Z"/><path d="M2 11h20"/></svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">학교 급식 정보 조회</h1>
        </div>
        <p className="text-indigo-100 text-lg opacity-90">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
      </div>
    </div>
  );
};

export default Header;
