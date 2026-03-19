import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

type Favourite = {
  code: string;
  name: string;
  brand: string;
  nutriScore: string;
  score: number;
};

export default function FavouritesScreen() {
  const [favs, setFavs] = useState<Favourite[]>([]);

  const getStatusLabel = (score: number) => {
    if (score >= 75) return 'Healthy';
    if (score >= 50) return 'Moderate';
    return 'Avoid';
  };

  const loadFavs = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem('favourites');
      setFavs(data ? (JSON.parse(data) as Favourite[]) : []);
    } catch {
      setFavs([]);
    }
  }, []);

  const removeItem = async (code: string) => {
    const updated = favs.filter((f) => f.code !== code);
    await AsyncStorage.setItem('favourites', JSON.stringify(updated));
    setFavs(updated);
    Alert.alert('Removed', 'Item removed from favourites.');
  };

  const clearAll = async () => {
    if (!favs.length) return;

    Alert.alert('Clear all favourites?', 'This will remove every saved item.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear All',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.setItem('favourites', JSON.stringify([]));
          setFavs([]);
          Alert.alert('Done', 'All favourites were cleared.');
        },
      },
    ]);
  };

  useFocusEffect(
    useCallback(() => {
      void loadFavs();
    }, [loadFavs])
  );

  if (!favs.length) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No favourites yet!</Text>
          <Text style={styles.emptySubtext}>Search for food and save items.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={favs}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.headerCard}>
            <View>
              <Text style={styles.headerTitle}>Saved Favourites</Text>
              <Text style={styles.headerSub}>{favs.length} items saved</Text>
            </View>
            <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
              <Text style={styles.clearBtnText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.textWrap}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.brand}>{item.brand}</Text>
              <Text style={styles.score}>
                Nutri-Score: {item.nutriScore} {String.fromCharCode(8226)}{' '}
                {getStatusLabel(item.score)}
              </Text>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.code)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ECFDF3' },
  list: { padding: 16, paddingBottom: 40 },
  headerCard: {
    marginBottom: 12,
    backgroundColor: '#D9FCE7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#14532D' },
  headerSub: { marginTop: 3, fontSize: 13, color: '#166534' },
  clearBtn: {
    backgroundColor: '#B91C1C',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  clearBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#1F2937' },
  emptySubtext: { fontSize: 14, color: '#6B7280', marginTop: 6, textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  textWrap: { flex: 1, marginRight: 12 },
  name: { fontSize: 15, fontWeight: '600', color: '#1F2937' },
  brand: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  score: { fontSize: 13, color: '#1A7A4A', marginTop: 4, fontWeight: '500' },
  remove: { fontSize: 13, color: '#DC2626', fontWeight: '700' },
});