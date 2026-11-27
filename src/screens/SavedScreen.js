import { StyleSheet, Text, View } from 'react-native';

// Kaydedilenler ekranı: ileride AsyncStorage'daki kayıtları gösterecek.
export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Henüz kayıt yok.</Text>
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
