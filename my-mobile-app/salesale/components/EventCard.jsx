import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function EventCard({ event, onBuyPress }) {
  const {
    id,
    title,
    type,
    place,
    date,
    time,
    performer,
    age,
    price1
  } = event || {};

  return (
    <View style={styles.eventCard}>
      {/* Тип события */}
      <View style={styles.detailsRow}>
        <Text style={styles.eventTitle}>{title}</Text>
        <Text style={styles.eventCardTitle}>
          {type === 'cinema' ? 'кино' : 'концерт'}
        </Text>
      </View>
      
      {/* Исполнитель для концертов */}
      {type === 'concert' && performer && (
        <Text style={styles.eventText}>Исполнитель: {performer}</Text>
      )}
      
      {/* Место */}
      <Text style={styles.eventText}>Место: {place}</Text>
      
      {/* Дата и время */}
      <View style={styles.detailsRow}>
        <Text style={styles.detailText}>📅 {date}</Text>
        <Text style={styles.detailText}>⏰ {time || '-'}</Text>
      </View>
      
      {/* Возраст и цена */}
      <View style={styles.detailsRow}>
        <Text style={styles.detailText}>Возраст: {age}</Text>
        <Text style={styles.detailText}>от {price1 || '-'} ₽</Text>
      </View>
      
      {/* Кнопка покупки */}
      <TouchableOpacity 
        style={styles.buyButton}
        onPress={() => onBuyPress(event)}
      >
        <Text style={styles.buyButtonText}>Купить билеты</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  eventCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 20,
    width: '90%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingHorizontal: 28,
    paddingVertical: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#000',
    shadowOpacity: 0.07,
  },
  eventCardTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: 'hidden',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(89, 129, 182, 0.1)',
    color: '#5b9bd5',
    flexWrap: 'wrap',
  },
  eventTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  eventText: {
    marginVertical: 6,
    color: '#2c3e50',
    fontSize: 16,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 15,
    color: '#666',
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  buyButton: {
    backgroundColor: '#000',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  buyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});