import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { fetchMeals } from '../api';
import MealRow from '../components/MealRow';

// Liste ekranı: API'den İtalyan yemeklerini çekip listeler.
export default function ListScreen({ navigation }) {
  const [meals, setMeals] = useState([]);
  const [query, setQuery] = useState('');
  const [sortAsc, setSortAsc] = useState(true); // true: A→Z, false: Z→A
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Veriyi çek; bitince yükleniyor durumunu kapat.
  // İnternet yoksa fetch hata fırlatır; uygulama çökmesin, hata ekranı gösterilsin.
  async function load() {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchMeals();
      setMeals(data);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  // Ekran ilk açıldığında veriyi bir kez çek.
  useEffect(() => {
    load();
  }, []);

  // Arama büyük/küçük harfe duyarsız: ikisini de küçük harfe çevirip karşılaştır.
  const filtered = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(query.toLowerCase())
  );

  // Ek kural 2: filtrelenmiş listenin KOPYASINI ada göre sırala (asıl veri bozulmaz).
  const sorted = [...filtered].sort((a, b) =>
    sortAsc
      ? a.strMeal.localeCompare(b.strMeal)
      : b.strMeal.localeCompare(a.strMeal)
  );

  // Veri gelene kadar ortada dönen bir gösterge.
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#b91c1c" />
        <Text style={styles.info}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Bağlantı yok. İnternetini kontrol et.</Text>
        <Pressable style={styles.sortButton} onPress={load}>
          <Text style={styles.sortText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TextInput
          style={styles.search}
          placeholder="Tarif ara..."
          placeholderTextColor="#94a3b8"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {/* Düğmenin yazısı o anki sırayı gösterir; basınca sıra tersine döner. */}
        <Pressable
          style={styles.sortButton}
          onPress={() => setSortAsc(!sortAsc)}
          accessibilityLabel={sortAsc ? 'Sıralama A→Z' : 'Sıralama Z→A'}
        >
          <Text style={styles.sortText}>{sortAsc ? 'A→Z' : 'Z→A'}</Text>
        </Pressable>
      </View>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <MealRow
            meal={item}
            onPress={() => navigation.navigate('Detail', item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>Tarif bulunamadı.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  info: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 16,
    marginBottom: 8,
  },
  search: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
    fontSize: 15,
  },
  sortButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#b91c1c',
  },
  sortText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  separator: {
    height: 1,
    marginLeft: 84,
    backgroundColor: '#e2e8f0',
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
});
