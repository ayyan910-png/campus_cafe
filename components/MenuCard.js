import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.75} onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>Rs. {price}</Text>
        </View>
        <Text style={styles.details}>{details || 'No details yet'}</Text>
        <Text style={styles.tapText}>Tap to add to order</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D8E3DC', borderRadius: 12, padding: 15, marginBottom: 11 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  name: { flex: 1, fontSize: 16, fontWeight: 'bold', color: '#243A31' },
  price: { fontSize: 15, fontWeight: 'bold', color: '#26734D' },
  details: { fontSize: 13, color: '#65736B', marginTop: 7 },
  tapText: { fontSize: 11, color: '#26734D', marginTop: 9, fontWeight: '600' },
});
