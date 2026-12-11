import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { buildIngredients, fetchMealDetail } from '../api';
import { isSaved, removeMeal, saveMeal } from '../storage';

// Detay ekranı: seçilen yemeğin kimliğini route.params ile alır,
// sonra o kimlikle tarifin ayrıntısını çeker.
export default function DetailScreen({ route }) {
  const { idMeal, strMeal, strMealThumb } = route.params;
  const [meal, setMeal] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  // Telefonun alttaki gezinme tuşlarının yüksekliği; yazı altında kalmasın.
  const insets = useSafeAreaInsets();

  // Ayrıntıyı çek; internet yoksa hata durumuna geç (uygulama çökmez).
  async function loadDetail() {
    setError(false);
    try {
      setMeal(await fetchMealDetail(idMeal));
    } catch (e) {
      setError(true);
    }
  }

  useEffect(() => {
    loadDetail();
    // Ekran açılınca bu yemeğin kayıtlı olup olmadığını oku.
    isSaved(idMeal).then(setSaved);
  }, [idMeal]);

  // Kayıtlıysa çıkar, değilse kaydet; sonra düğmenin durumunu güncelle.
  async function toggleSave() {
    if (saved) {
      await removeMeal(idMeal);
    } else {
      await saveMeal({ idMeal, strMeal, strMealThumb });
    }
    setSaved(!saved);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + 32 },
      ]}
    >
      <Image source={{ uri: strMealThumb }} style={styles.image} />
      <Text style={styles.title}>{strMeal}</Text>

      {/* Ayrıntı gelene kadar gösterge, hata olursa mesaj + Tekrar dene. */}
      {!meal && !error && (
        <ActivityIndicator style={styles.loader} size="large" color="#b91c1c" />
      )}
      {error && (
        <>
          <Text style={styles.errorText}>Bağlantı yok. Tarif yüklenemedi.</Text>
          <Pressable style={styles.videoButton} onPress={loadDetail}>
            <Text style={styles.videoText}>Tekrar dene</Text>
          </Pressable>
        </>
      )}

      {/* Ayrıntı gelene kadar meal null; gelince bilgileri göster. */}
      {meal && (
        <Text style={styles.meta}>
          {meal.strCategory} · {meal.strArea}
        </Text>
      )}

      <Pressable
        style={[styles.saveButton, saved && styles.saveButtonActive]}
        onPress={toggleSave}
      >
        <Text style={[styles.saveText, saved && styles.saveTextActive]}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

      {/* strYoutube doluysa videoyu YouTube'da aç. */}
      {meal?.strYoutube ? (
        <Pressable
          style={styles.videoButton}
          onPress={() => Linking.openURL(meal.strYoutube)}
        >
          <Text style={styles.videoText}>▶ Videoyu aç</Text>
        </Pressable>
      ) : null}

      {/* Malzemeler ve hazırlanış, ayrıntı geldikten sonra birlikte gösterilir. */}
      {meal && (
        <>
          <Text style={styles.section}>Malzemeler</Text>
          {buildIngredients(meal).map((line, index) => (
            <Text key={index} style={styles.ingredient}>
              • {line}
            </Text>
          ))}

          <Text style={styles.section}>Hazırlanışı</Text>
          <Text style={styles.body}>{meal.strInstructions}</Text>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#e2e8f0',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  meta: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  loader: {
    marginTop: 24,
  },
  errorText: {
    marginTop: 16,
    fontSize: 15,
    color: '#b91c1c',
  },
  saveButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#b91c1c',
    backgroundColor: '#fff',
  },
  saveButtonActive: {
    borderColor: '#64748b',
  },
  saveText: {
    color: '#b91c1c',
    fontWeight: '700',
    fontSize: 15,
  },
  saveTextActive: {
    color: '#64748b',
  },
  videoButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#b91c1c',
  },
  videoText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  section: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 20,
    marginBottom: 8,
  },
  ingredient: {
    fontSize: 15,
    color: '#334155',
    paddingVertical: 2,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
});
