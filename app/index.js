import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const menuItems = [
  { id: '1', name: 'Chicken Burger', price: 250, details: 'Chicken burger with lettuce and sauce.' },
  { id: '2', name: 'Club Sandwich', price: 220, details: 'Chicken and vegetable sandwich.' },
  { id: '3', name: 'French Fries', price: 120 },
  { id: '4', name: 'Chicken Biryani', price: 280, details: 'Rice served with chicken.' },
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
    <MenuCard name={item.name} price={item.price} details={item.details} onPress={() => handleAddToOrder(item.price)} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.cafeName}>Campus Cafe</Text>
        <Text style={styles.subtitle}>Food Menu</Text>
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
          <Text style={styles.orderTitle}>Order Summary</Text>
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
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  cafeName: { fontSize: 25, fontWeight: 'bold', color: '#000000' },
  subtitle: { fontSize: 16, color: '#555555', marginTop: 4, marginBottom: 22 },
  itemCount: { fontSize: 16, fontWeight: 'bold', color: '#222222', marginBottom: 10 },
  list: { paddingBottom: 10 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  emptyText: { textAlign: 'center', color: '#555555', fontSize: 16 },
  orderBox: { borderWidth: 1, borderColor: '#CCCCCC', padding: 14, marginTop: 8, marginBottom: 12 },
  orderTitle: { fontSize: 18, fontWeight: 'bold', color: '#000000', marginBottom: 8 },
  orderText: { fontSize: 15, color: '#222222', marginBottom: 5 },
  totalText: { fontSize: 16, fontWeight: 'bold', color: '#000000', marginBottom: 12 },
  clearButton: { backgroundColor: '#333333', padding: 11, alignItems: 'center' },
  clearButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});
