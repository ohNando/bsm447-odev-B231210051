import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import MealRow from '../components/MealRow';
import { getSaved } from '../storage';

// Kaydedilenler ekranı: AsyncStorage'daki kayıtları listeler.
export default function SavedScreen({ navigation }) {
  const [saved, setSaved] = useState([]);

  // Sekmeye her dönüldüğünde yeniden oku; Detay'da yapılan değişiklik hemen görünsün.
  useFocusEffect(
    useCallback(() => {
      getSaved().then(setSaved);
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <MealRow
            meal={item}
            onPress={() => navigation.navigate('Detail', item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Henüz kayıt yok. Bir tarifin detayından "Kaydet"e dokun.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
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
