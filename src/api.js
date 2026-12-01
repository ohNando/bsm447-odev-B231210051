// TheMealDB adresleri tek yerde dursun; parametre değişirse sadece burası değişir.
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const AREA = 'Italian';

// Liste: İtalyan mutfağındaki yemekler (ad, görsel, kimlik).
export async function fetchMeals() {
  const response = await fetch(`${BASE_URL}/filter.php?a=${AREA}`);
  const data = await response.json();
  // Geçersiz bir parametrede API { meals: null } döner; boş dizi verelim.
  return data.meals ?? [];
}
