import { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Dimensions} from "react-native";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CartContext } from '../../context/CartContext';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";

export default function cinemaDetailScreen() {
  const { id } = useLocalSearchParams();
    const router = useRouter();
    const { addToCart } = useContext(CartContext);
    const { isDesktop } = useResponsive();
    const [loading, setLoading] = useState(true);

  const screenWidth = Dimensions.get('window').width;
  const seatSize = screenWidth < 400 ? 16 : 18;
  const seatGap = screenWidth < 400 ? 5 : 7;

  interface Cinema {
    id: string | number;
    title: string;
    performer?: string;
    date: string;
    time?: string;
    place: string;
    price1: number;
    price2?: number;
    age: number;
    }

    const [cinema, setcinema] = useState<Cinema | null>(null);
  
  useEffect(() => {
    fetch(`http://192.168.1.101:3001/events/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Киносеанс не найден");
        return res.json();
      })
      .then(data => {
        setcinema(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки:', err);
        setLoading(false);
      });
  }, [id]);
  
  const handleAddTicket = (row, seatNumber) => {
    if (!cinema) return;
    
    addToCart({
      id: `${id}-${row}-${seatNumber}`,
      eventId: id,
      title: cinema.title,
      date: cinema.date,
      time: cinema.time,
      place: cinema.place,
      age: cinema.age,
      row,
      seat: seatNumber,
      price1: cinema.price1,
    });
    
    Alert.alert('Успешно!', `Билет добавлен: Ряд ${row}, Место ${seatNumber}`);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Загрузка киносеанса...</Text>
        </View>
      </View>
    );
  }

  if (!cinema) {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.center}>
          <Text style={styles.errorText}>Киносеанс не найден</Text>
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
      
      <ScrollView>
        <View style={styles.about}>
          <Text style={styles.type}>Кино</Text>
          <Text style={styles.place}>{cinema.age}</Text>
          <Text style={styles.title1}>{cinema.title}</Text>
          <Text style={styles.place}>{cinema.place}</Text>
        </View>

        {/* Схема зала */}
        <View style={styles.selection}>
          <Text style={styles.date}>
            {cinema.date} • {cinema.time || '-'}
          </Text>
          
          <View style={styles.stage}>
            {/* Легенда цен */}
            <View style={styles.price}>
              <View style={styles.firstPr}>
                <View style={styles.beforeBlue} />
                <Text>{cinema.price1}</Text>
              </View>
            </View>

            {/* Балкон */}
            <View style={styles.terrace}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator
              contentContainerStyle={styles.terraceScroll}
            >
              <View>
                {['1', '2', '3', '4', '5', '6'].map(row => (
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


            {/* Экран */}
            <View style={styles.mainStage}>
              <Text style={styles.stageText}>ЭКРАН</Text>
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
  // Заголовок
  about: {
    height: 220,
    backgroundColor: 'black',
    color: 'white',
    paddingLeft: '10%',
  },
  type: {
    marginTop: 20,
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
    fontSize: 30,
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
  },
  date: {
    fontSize: 20,
    marginBottom: 30,
    fontWeight: '600',
  },
  stage: {
    width: '90%',
    maxWidth: 1000,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    alignItems: 'center',
    paddingBottom: 40,
    backgroundColor: 'white',
  },
  // Легенда цен
  price: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  firstPr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 30,
    backgroundColor: 'white',
  },
  beforeBlue: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#02acf6',
    marginRight: 8,
  },
  // Зал
  terrace: {
    height: 400,
    width: '80%',
    borderWidth: 1,
    borderColor: '#eee',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: 30,
    paddingVertical: 20,
    alignItems: 'center',
    gap: 15,
  },
  terraceRow: {
    flexDirection: 'row',
    gap: 8,
  },
  terraceSeat: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#02acf6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatInner: {
    borderRadius: 5,
    backgroundColor: 'white',
  },
  // Экран
  mainStage: {
    width: '80%',
    height: 80,
    backgroundColor: '#c2c2c2',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginTop: -30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stageText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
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