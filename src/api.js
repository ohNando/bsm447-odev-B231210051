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

// Detay: liste isteği sadece ad/görsel/kimlik döndürür,
// tarifin ayrıntısı için kimlikle ikinci bir istek gerekir.
export async function fetchMealDetail(idMeal) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${idMeal}`);
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}

// Konuya özel beklenti: strIngredient1..20 ve strMeasure1..20 alanlarından
// boş olmayanları döngüyle birleştirip "320g – Spaghetti" gibi bir dizi yap.
export function buildIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = (meal[`strIngredient${i}`] ?? '').trim();
    // "1  bunch" gibi çift boşlukları tek boşluğa indir.
    const measure = (meal[`strMeasure${i}`] ?? '').trim().replace(/\s+/g, ' ');
    if (ingredient) {
      list.push(measure ? `${measure} – ${ingredient}` : ingredient);
    }
  }
  return list;
}
