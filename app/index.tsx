import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FoodCard from '../components/FoodCard';

type Product = {
  id?: string;
  code?: string;
  product_name?: string;
  brands?: string;
  nutrition_grades?: string;
};

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const searchFood = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&json=true&page_size=10&lc=en&countries_tags=en:india`
      );
      const data = await res.json();
      const products = (data?.products as Product[]) || [];

      setResults(products);

      if (!products.length) {
        setError('No results found. Try another food item.');
      }
    } catch {
      setError('Something went wrong. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    if (!results.length || !query.trim()) return;

    setRefreshing(true);
    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&json=true&page_size=10&lc=en&countries_tags=en:india`
      );
      const data = await res.json();
      setResults((data?.products as Product[]) || []);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>FreshCheck</Text>
          <Text style={styles.subtitle}>Scan food choices quickly with Nutri-Score insights</Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="e.g. apple, chips, milk..."
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={searchFood}
            returnKeyType="search"
          />
          <TouchableOpacity
            style={[styles.button, loading ? styles.buttonDisabled : null]}
            onPress={searchFood}
            disabled={loading}
          >
            <Text style={styles.buttonText}>{loading ? 'Searching...' : 'Search'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.helperText}>Results are filtered to products listed in India.</Text>

        {loading ? <ActivityIndicator size="large" color="#1A7A4A" style={styles.loader} /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <FlatList
          data={results}
          keyExtractor={(item, index) => item.code || item.id || `${index}`}
          renderItem={({ item }) => <FoodCard product={item} />}
          contentContainerStyle={[styles.listContent, !results.length ? styles.emptyListContent : null]}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#1A7A4A" />}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No products yet</Text>
                <Text style={styles.emptySub}>Search for a food item to view its health status.</Text>
              </View>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ECFDF3' },
  container: { flex: 1, paddingHorizontal: 16 },
  hero: {
    marginTop: 8,
    marginBottom: 12,
    backgroundColor: '#D9FCE7',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  title: { fontSize: 28, fontWeight: '800', color: '#14532D' },
  subtitle: { fontSize: 14, color: '#166534', marginTop: 4 },
  searchRow: { flexDirection: 'row', columnGap: 8, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  button: {
    backgroundColor: '#1A7A4A',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  helperText: { color: '#4B5563', fontSize: 12, marginBottom: 10 },
  loader: { marginTop: 20 },
  error: { color: '#DC2626', textAlign: 'center', marginTop: 10 },
  listContent: { paddingBottom: 40 },
  emptyListContent: { flexGrow: 1, justifyContent: 'center' },
  emptyState: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 24,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DCFCE7',
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#14532D' },
  emptySub: { marginTop: 6, fontSize: 13, textAlign: 'center', color: '#6B7280' },
});