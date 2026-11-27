import { StyleSheet, Text, View } from 'react-native';

// Detay ekranı: seçilen yemeğin kimliğini route.params ile alır.
export default function DetailScreen({ route }) {
  const { idMeal, strMeal } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{strMeal}</Text>
      <Text style={styles.meta}>Kimlik: {idMeal}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  meta: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 4,
  },
});
