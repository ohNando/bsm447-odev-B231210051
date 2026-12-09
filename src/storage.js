import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen yemekler telefonda bu anahtar altında JSON dizi olarak durur.
const KEY = 'saved_meals';

// Kayıtlı yemekleri oku; hiç kayıt yoksa boş dizi döner.
export async function getSaved() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}
