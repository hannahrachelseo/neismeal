
import React, { useState } from 'react';
import { EDUCATION_OFFICES } from '../constants';
import { SearchParams } from '../types';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [params, setParams] = useState<SearchParams>({
    officeCode: EDUCATION_OFFICES[0].code,
    schoolName: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.schoolName.trim()) {
      alert('학교명을 입력해주세요.');
      return;
    }
    onSearch(params);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 -mt-16">
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col lg:flex-row items-end gap-4 lg:gap-6 border border-gray-100"
      >
        <div className="w-full lg:w-1/4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">교육청 선택</label>
          <select 
            value={params.officeCode}
            onChange={(e) => setParams({ ...params, officeCode: e.target.value })}
            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-900"
          >
            {EDUCATION_OFFICES.map((office) => (
              <option key={office.code} value={office.code}>{office.name}</option>
            ))}
          </select>
        </div>

        <div className="w-full lg:w-1/4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">학교명 입력</label>
          <input 
            type="text"
            placeholder="예: 역삼중학교"
            value={params.schoolName}
            onChange={(e) => setParams({ ...params, schoolName: e.target.value })}
            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-900"
          />
        </div>

        <div className="w-full lg:w-2/5 flex items-end gap-2">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">조회 기간</label>
            <div className="flex items-center gap-2">
              <input 
                type="date"
                value={params.startDate}
                onChange={(e) => setParams({ ...params, startDate: e.target.value })}
                className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-900"
              />
              <span className="text-gray-400">~</span>
              <input 
                type="date"
                value={params.endDate}
                onChange={(e) => setParams({ ...params, endDate: e.target.value })}
                className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-900"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={isLoading}
          className="w-full lg:w-auto h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          ) : (
            <>
              <svg className="w-5 w-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              급식 조회하기
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default SearchForm;
