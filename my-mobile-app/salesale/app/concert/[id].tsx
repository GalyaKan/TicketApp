import { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator,Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CartContext } from '../../context/CartContext';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";

export default function ConcertDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useContext(CartContext);
  const { isDesktop } = useResponsive();
  const [loading, setLoading] = useState(true);
  
  const screenWidth = Dimensions.get('window').width;
  const seatSize = screenWidth < 400 ? 16 : 18;
  const seatGap = screenWidth < 400 ? 5 : 7;
  
  interface Concert {
    id: string | number;
    title: string;
    performer?: string;
    date: string;
    time?: string;
    place: string;
    price1: number;
    price2?: number;
  }

  const [concert, setConcert] = useState<Concert | null>(null);

  useEffect(() => {
    fetch(`http://192.168.1.101:3001/events/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Концерт не найден");
        return res.json();
      })
      .then(data => {
        setConcert(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки:', err);
        setLoading(false);
      });
  }, [id]);
  
  const handleAddTicket = (row, seatNumber) => {
    if (!concert) return;
    
    addToCart({
      id: `${id}-${row}-${seatNumber}`,
      eventId: id,
      title: concert.title,
      performer: concert.performer,
      date: concert.date,
      time: concert.time,
      place: concert.place,
      row,
      seat: seatNumber,
      price1: concert.price1,
      price2: concert.price2,
    });
    
    Alert.alert('Успешно!', `Билет добавлен: Ряд ${row}, Место ${seatNumber}`);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Загрузка концерта...</Text>
        </View>
      </View>
    );
  }

  if (!concert) {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.center}>
          <Text style={styles.errorText}>Концерт не найден</Text>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Назад</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Заголовок с ДАННЫМИ из API */}
        <View style={styles.about}>
          <Text style={styles.type}>Концерт</Text>
          <Text style={styles.name}>{concert.performer}</Text>
          <Text style={styles.title1}>{concert.title}</Text>
          <Text style={styles.place}>{concert.place}</Text>
        </View>

        {/* Схема зала */}
        <View style={styles.selection}>
          <Text style={styles.date}>
            {concert.date} • {concert.time || '19:00'}
          </Text>
          
          <View style={[styles.stage, { width: '100%', maxWidth: 1000 }]}>
            {/* Легенда цен */}
            <View style={styles.price}>
              <View style={styles.firstPr}>
                <View style={styles.beforeBlue} />
                <Text style={styles.priceText}>{concert.price1} ₽</Text>
              </View>
              <View style={styles.secondPr}>
                <View style={styles.beforeGreen} />
                <Text style={styles.priceText}>{concert.price2} ₽</Text>
              </View>
            </View>

            {/* Балкон - ИСПРАВЛЕНА ЧАСТЬ */}
            <View style={styles.terrace}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator
                contentContainerStyle={styles.terraceScroll}
            >
                <View>
                {['1', '2', '3'].map(row => (
                    <View key={row} style={styles.terraceRow}>
                    {[...Array(20)].map((_, i) => (
                        <TouchableOpacity
                        key={i}
                        style={[
                            styles.terraceSeat,
                            {
                            width: seatSize,
                            height: seatSize,
                            borderRadius: seatSize / 2,
                            margin: seatGap / 2,
                            },
                        ]}
                        onPress={() => handleAddTicket(row, i + 1)}
                        />
                    ))}
                    </View>
                ))}
                </View>
            </ScrollView>
            </View>


            {/* Танцпол */}
            <View style={styles.danceFloor}>
              <TouchableOpacity
                style={[
                  styles.danceSpot,
                  { width: seatSize * 1.5, height: seatSize * 1.5 }
                ]}
                onPress={() => handleAddTicket('Танцпол', 1)}
              />
            </View>

            {/* Сцена */}
            <View style={styles.mainStage}>
              <Text style={styles.stageText}>СЦЕНА</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  // Заголовок
  about: {
    height: 220,
    backgroundColor: 'black',
    color: 'white',
    paddingLeft: '10%',
    paddingTop: 20,
  },
  type: {
    fontSize: 16,
    color: 'white',
    marginBottom: 10,
  },
  name: {
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  title1: {
    fontSize: 24,
    color: 'white',
    marginBottom: 10,
  },
  place: {
    fontSize: 18,
    color: 'white',
  },
  // Схема зала
  selection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 10,
  },
  date: {
    fontSize: 20,
    marginBottom: 30,
    fontWeight: '600',
    textAlign: 'center',
  },
  stage: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    alignItems: 'center',
    paddingBottom: 40,
    backgroundColor: 'white',
    alignSelf: 'center',
  },
  // Легенда цен
  price: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15,
    paddingHorizontal: 10,
  },
  firstPr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 30,
    backgroundColor: 'white',
  },
  secondPr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 30,
    backgroundColor: 'white',
  },
  priceText: {
    fontSize: 14,
    fontWeight: '600',
  },
  beforeBlue: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#02acf6',
    marginRight: 6,
  },
  beforeGreen: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#02f63f',
    marginRight: 6,
  },
  // Балкон - ОСНОВНЫЕ ИЗМЕНЕНИЯ
  terrace: {
    width: '80%', // Увеличиваем ширину для мобильных
    maxWidth: 800,
    borderWidth: 1,
    borderColor: '#eee',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: 20,
    paddingVertical: 15,
    alignItems: 'center',
    gap: 10,
  },
  terraceRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    maxWidth: '100%',
  },
  terraceSeat: {
    backgroundColor: '#02acf6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Танцпол
  danceFloor: {
    width: '80%',
    height: 150, // Уменьшили высоту
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginTop: 10,
  },
  danceSpot: {
    borderRadius: 50, // Круглая форма
    backgroundColor: '#02f63f',
  },
  // Сцена
  mainStage: {
    width: '80%',
    height: 100, // Уменьшили высоту
    backgroundColor: '#c2c2c2',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginTop: -20, // Немного уменьшили перекрытие
    justifyContent: 'center',
    alignItems: 'center',
  },
  stageText: {
    color: 'white',
    fontSize: 24, // Уменьшили размер шрифта
    fontWeight: 'bold',
    textAlign: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 18,
    color: '#FF3B30',
    marginBottom: 20,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});