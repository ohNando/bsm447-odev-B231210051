import { StyleSheet, Text, View } from 'react-native';

// Liste ekranı: ileride API'den İtalyan yemeklerini çekip listeleyecek.
export default function ListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>İtalyan yemekleri burada listelenecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  text: {
    fontSize: 16,
    color: '#475569',
  },
});
