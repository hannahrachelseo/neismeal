
import { NEIS_API_KEY, NEIS_BASE_URL } from '../constants';
import { SchoolInfo, MealInfo } from '../types';

export const fetchSchoolInfo = async (officeCode: string, schoolName: string): Promise<SchoolInfo | null> => {
  try {
    const response = await fetch(
      `${NEIS_BASE_URL}/schoolInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`
    );
    const data = await response.json();
    
    if (data.schoolInfo && data.schoolInfo[1]?.row) {
      return data.schoolInfo[1].row[0];
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch school info:", error);
    return null;
  }
};

export const fetchMealInfo = async (
  officeCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<MealInfo[]> => {
  try {
    // Dates must be in YYYYMMDD format
    const formattedStart = startDate.replace(/-/g, '');
    const formattedEnd = endDate.replace(/-/g, '');
    
    const response = await fetch(
      `${NEIS_BASE_URL}/mealServiceDietInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${formattedStart}&MLSV_TO_YMD=${formattedEnd}`
    );
    const data = await response.json();
    
    if (data.mealServiceDietInfo && data.mealServiceDietInfo[1]?.row) {
      return data.mealServiceDietInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch meal info:", error);
    return [];
  }
};
