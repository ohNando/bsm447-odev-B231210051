import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { fetchMeals } from '../api';
import MealRow from '../components/MealRow';

// Liste ekranı: API'den İtalyan yemeklerini çekip listeler.
export default function ListScreen({ navigation }) {
  const [meals, setMeals] = useState([]);

  // Ekran ilk açıldığında veriyi bir kez çek.
  useEffect(() => {
    fetchMeals().then(setMeals);
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <MealRow
            meal={item}
            onPress={() => navigation.navigate('Detail', item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
