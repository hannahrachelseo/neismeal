
import React from 'react';
import { MealInfo } from '../types';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  // Format Date: 20231025 -> 2023년 10월 25일
  const formatDate = (dateStr: string) => {
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return `${year}년 ${month}월 ${day}일`;
  };

  // Clean dishes: split by <br/> and remove allergy numbers (e.g. "Rice (1.2.3)")
  const dishes = meal.DDISH_NM
    .split('<br/>')
    .map(dish => dish.trim())
    .filter(dish => dish.length > 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{formatDate(meal.MLSV_YMD)}</h3>
        <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-100">
          {meal.CAL_INFO}
        </span>
      </div>
      
      <div className="mb-4">
        <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-1 rounded-full">
          {meal.MMEAL_SC_NM}
        </span>
      </div>

      <div className="mt-2">
        <p className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">오늘의 메뉴</p>
        <ul className="space-y-2">
          {dishes.map((dish, idx) => (
            <li key={idx} className="text-gray-700 flex items-start gap-2">
              <span className="text-indigo-300 mt-1">•</span>
              <span className="text-base leading-relaxed">{dish}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MealCard;
