import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen yemekler telefonda bu anahtar altında JSON dizi olarak durur.
const KEY = 'saved_meals';

// Kayıtlı yemekleri oku; hiç kayıt yoksa boş dizi döner.
export async function getSaved() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

// Yemeği kaydet: listede yoksa sadece gereken alanlarla ekle.
export async function saveMeal(meal) {
  const list = await getSaved();
  if (!list.some((item) => item.idMeal === meal.idMeal)) {
    list.push({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
    });
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  }
}
