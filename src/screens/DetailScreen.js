import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { fetchMealDetail } from '../api';

// Detay ekranı: seçilen yemeğin kimliğini route.params ile alır,
// sonra o kimlikle tarifin ayrıntısını çeker.
export default function DetailScreen({ route }) {
  const { idMeal, strMeal } = route.params;
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetchMealDetail(idMeal).then(setMeal);
  }, [idMeal]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{strMeal}</Text>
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
    paddingBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
});
