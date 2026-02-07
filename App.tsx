
import React, { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import MealCard from './components/MealCard';
import { SearchParams, MealInfo, SchoolInfo } from './types';
import { fetchSchoolInfo, fetchMealInfo } from './services/neisService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const school = await fetchSchoolInfo(params.officeCode, params.schoolName);
      
      if (!school) {
        setError("해당 학교를 찾을 수 없습니다. 교육청과 학교명을 다시 확인해주세요.");
        setMeals([]);
        setSelectedSchool(null);
        setIsLoading(false);
        return;
      }

      setSelectedSchool(school);
      const mealList = await fetchMealInfo(
        school.ATPT_OFCDC_SC_CODE,
        school.SD_SCHUL_CODE,
        params.startDate,
        params.endDate
      );
      
      setMeals(mealList);
      if (mealList.length === 0) {
        setError("해당 기간에 조회된 급식 정보가 없습니다.");
      }
    } catch (err) {
      setError("조회 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main>
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        <div className="max-w-6xl mx-auto px-6 mt-12">
          {selectedSchool && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-8 flex items-center gap-3">
              <div className="bg-indigo-600 p-1.5 rounded-full">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
              </div>
              <p className="text-indigo-900 font-semibold">
                현재 선택된 학교: <span className="underline decoration-indigo-300 underline-offset-4">{selectedSchool.SCHUL_NM}</span>
              </p>
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500 font-medium">급식 정보를 불러오는 중입니다...</p>
            </div>
          ) : error ? (
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-10 text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">조회 결과 없음</h3>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : hasSearched && meals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meals.map((meal, index) => (
                <MealCard key={`${meal.MLSV_YMD}-${index}`} meal={meal} />
              ))}
            </div>
          ) : !hasSearched && (
            <div className="py-20 text-center">
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">학교를 검색해보세요</h3>
              <p className="text-gray-500">교육청을 선택하고 학교명을 입력하여 급식 정보를 조회할 수 있습니다.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 mt-20 pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm">© 2025 NEIS 학교 급식 정보 조회 서비스. 데이터 출처: 나이스 교육정보 개방 포털.</p>
      </footer>
    </div>
  );
};

export default App;
