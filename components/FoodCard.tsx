import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HealthBadge from './HealthBadge';
import { getHealthScore } from '../utils/healthScore';

type Product = {
  code?: string;
  product_name_en?: string;
  product_name?: string;
  brands?: string;
  nutrition_grades?: string;
};

type Favourite = {
  code: string;
  name: string;
  brand: string;
  nutriScore: string;
  score: number;
};

export default function FoodCard({ product }: { product: Product }) {
  const name = product.product_name_en || product.product_name || 'Unknown Product';
  const brand = product.brands || 'Unknown Brand';
  const nutriScore = product.nutrition_grades?.toUpperCase() || 'N/A';
  const score = getHealthScore(nutriScore);

  const saveFavourite = async () => {
    if (!product.code) {
      Alert.alert('Unavailable', 'This item has no product code and cannot be saved.');
      return;
    }

    try {
      const existing = await AsyncStorage.getItem('favourites');
      const favs = existing ? (JSON.parse(existing) as Favourite[]) : [];
      const alreadySaved = favs.find((f) => f.code === product.code);

      if (alreadySaved) {
        Alert.alert('Already saved', `${name} is already in your favourites.`);
        return;
      }

      favs.push({ code: product.code, name, brand, nutriScore, score });
      await AsyncStorage.setItem('favourites', JSON.stringify(favs));
      Alert.alert('Saved', `${name} added to favourites.`);
    } catch {
      Alert.alert('Error', 'Could not save favourite.');
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
          <Text style={styles.brand}>{brand}</Text>
        </View>
        <HealthBadge score={score} nutriScore={nutriScore} />
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={saveFavourite}>
        <Text style={styles.saveBtnText}>Save to Favourites</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  info: { flex: 1, paddingRight: 10 },
  name: { fontSize: 15, fontWeight: '600', color: '#1F2937' },
  brand: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  saveBtn: {
    marginTop: 10,
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  saveBtnText: { color: '#1A7A4A', fontWeight: '600', fontSize: 13 },
});