import { Button, StyleSheet, Text, View } from 'react-native';

// Liste ekranı: ileride API'den İtalyan yemeklerini çekip listeleyecek.
// Şimdilik navigasyonu denemek için örnek bir tarife gidiyor.
export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>İtalyan yemekleri burada listelenecek.</Text>
      <Button
        title="Örnek tarifi aç"
        color="#b91c1c"
        onPress={() =>
          navigation.navigate('Detail', {
            idMeal: '52982',
            strMeal: 'Spaghetti alla Carbonara',
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#f8fafc',
  },
  text: {
    fontSize: 16,
    color: '#475569',
  },
});
