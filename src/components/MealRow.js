import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

// Tek bir yemek satırı. Liste ve Kaydedilenler ekranı ortak kullanır.
export default function MealRow({ meal, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.thumb} />
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={2}>
          {meal.strMeal}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  texts: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
});
