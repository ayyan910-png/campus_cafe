import { useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MenuCard from '../components/MenuCard';

const menuItems = [
  { id: '1', name: 'Chicken Burger', price: 250, details: 'Grilled chicken with fresh lettuce and sauce.' },
  { id: '2', name: 'Club Sandwich', price: 220, details: 'Three-layer sandwich with chicken and vegetables.' },
  { id: '3', name: 'French Fries', price: 120 },
  { id: '4', name: 'Chicken Biryani', price: 280, details: 'Aromatic rice served with chicken.' },
  { id: '5', name: 'Cold Coffee', price: 150 },
];

export default function HomeScreen() {
  const [items, setItems] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddToOrder = (price) => {
    setItems((currentItems) => currentItems + 1);
    setTotal((currentTotal) => currentTotal + price);
  };

  const handleClear = () => {
    setItems(0);
    setTotal(0);
  };

  const renderMenuItem = ({ item }) => (
    <MenuCard
      name={item.name}
      price={item.price}
      details={item.details}
      onPress={() => handleAddToOrder(item.price)}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.cafeName}>Campus Corner Cafe</Text>
        <Text style={styles.subtitle}>Fresh food for every break</Text>
        <Text style={styles.itemCount}>{menuItems.length} items on the menu</Text>

        <FlatList
          data={menuItems}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
          contentContainerStyle={menuItems.length === 0 ? styles.emptyList : styles.list}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.orderBox}>
          <Text style={styles.orderTitle}>Your Order</Text>
          <Text style={styles.orderText}>Items: {items}</Text>
          <Text style={styles.totalText}>Total: Rs. {total}</Text>
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F5' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  cafeName: { fontSize: 29, fontWeight: 'bold', color: '#173F35' },
  subtitle: { fontSize: 14, color: '#66756F', marginTop: 5, marginBottom: 22 },
  itemCount: { fontSize: 16, fontWeight: '600', color: '#263B34', marginBottom: 10 },
  list: { paddingBottom: 12 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  emptyText: { textAlign: 'center', color: '#6B7772', fontSize: 16 },
  orderBox: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginTop: 8, marginBottom: 14, borderWidth: 1, borderColor: '#DCE6E0' },
  orderTitle: { fontSize: 18, fontWeight: 'bold', color: '#173F35', marginBottom: 8 },
  orderText: { fontSize: 15, color: '#34443D', marginBottom: 4 },
  totalText: { fontSize: 17, fontWeight: 'bold', color: '#173F35', marginBottom: 12 },
  clearButton: { backgroundColor: '#173F35', paddingVertical: 12, borderRadius: 9, alignItems: 'center' },
  clearButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
});
