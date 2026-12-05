import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { fetchMeals } from '../api';
import MealRow from '../components/MealRow';

// Liste ekranı: API'den İtalyan yemeklerini çekip listeler.
export default function ListScreen({ navigation }) {
  const [meals, setMeals] = useState([]);
  const [query, setQuery] = useState('');
  const [sortAsc, setSortAsc] = useState(true); // true: A→Z, false: Z→A

  // Ekran ilk açıldığında veriyi bir kez çek.
  useEffect(() => {
    fetchMeals().then(setMeals);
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

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TextInput
          style={styles.search}
          placeholder="Tarif ara..."
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {/* Düğmenin yazısı o anki sırayı gösterir; basınca sıra tersine döner. */}
        <Pressable
          style={styles.sortButton}
          onPress={() => setSortAsc(!sortAsc)}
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
