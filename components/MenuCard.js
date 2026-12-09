import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>Rs. {price}</Text>
        </View>
        <Text style={styles.details}>{details || 'No details yet'}</Text>
        <Text style={styles.tapText}>Tap to add</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#CCCCCC', padding: 12, marginBottom: 10, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { flex: 1, fontSize: 16, fontWeight: 'bold', color: '#000000' },
  price: { fontSize: 15, color: '#000000', fontWeight: 'bold' },
  details: { fontSize: 13, color: '#555555', marginTop: 6 },
  tapText: { fontSize: 12, color: '#333333', marginTop: 8 },
});
