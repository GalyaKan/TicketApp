import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity,Modal } from "react-native";
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";
import EventCard from '../../components/EventCard';

export default function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState('');
  const [events, setEvents] = useState<EventItem[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);
  const { isDesktop } = useResponsive();
  const router = useRouter();

  useEffect(() => {
    if (selectedDate === '') return;
    fetch(`http://192.168.1.101:3001/events?date=${selectedDate}`)
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => {
        console.error('Ошибка загрузки данных:', err);
      });
  }, [selectedDate]);

  const handleBuy = (event: any) => {
    if (event.type === 'cinema') {
      router.push(`/cinema/${event.id}`);
    } else if (event.type === 'concert') {
      router.push(`/concert/${event.id}`);
    }
  };

  const formatDateDisplay = (dateString) => {
    if (!dateString) return 'Выберите дату';
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('ru-RU', options);
  };

  interface EventItem {
    id: string | number;
    type: 'cinema' | 'concert';
    title: string;
    date: string;
  }

  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={[isDesktop && styles.desktopContent, styles.content]}>
          <Text style={styles.title}>Выберите дату</Text>
          <TouchableOpacity 
            style={styles.dateButton}
            onPress={() => setShowCalendar(true)}
          >
            <Text style={styles.dateButtonText}>
              {selectedDate ? formatDateDisplay(selectedDate) : 'дд.мм.гггг'}
            </Text>
          </TouchableOpacity>
          <Modal
            visible={showCalendar}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowCalendar(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.calendarContainer}>
                <Calendar
                  onDayPress={(day) => {
                    setSelectedDate(day.dateString);
                    setShowCalendar(false);
                  }}
                  markedDates={{
                    [selectedDate]: { 
                      selected: true, 
                      selectedColor: '#3498db',
                      selectedTextColor: '#ffffff'
                    }
                  }}
                  theme={{
                    todayTextColor: '#e74c3c',
                    arrowColor: '#3498db',
                    monthTextColor: '#2c3e50',
                    textMonthFontWeight: 'bold',
                  }}
                />
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={() => setShowCalendar(false)}
                >
                  <Text style={styles.closeButtonText}>Закрыть</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          
          <View style={styles.Greed}>
            {!selectedDate ? (
              <Text style={styles.message}>Пожалуйста, выберите дату выше.</Text>
            ) : events.length === 0 ? (
              <Text style={styles.message}>На эту дату мероприятий нет.</Text>
            ) : (
              events.map(event => (
              <EventCard 
                key={event.id}
                event={event}
                onBuyPress={handleBuy}
              />
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  desktopContent: {
    maxWidth: 800,
    alignSelf: 'center',
    justifyContent: "center",
    alignItems: "center",
    width: '100%',
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'Segoe UI',
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 32,
    marginBottom: 24,
    color: "#2c3e50",
  },
  dateButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 6,
    width: 160,
    height: 36.4,
    alignItems: 'center',
    justifyContent: "center",
    marginBottom: 20,
    alignSelf: 'center',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#2c3e50',
    fontFamily: 'Segoe UI',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: "center",
  },
  calendarContainer: {
    width: '90%',
    maxWidth: 420,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  closeButton: {
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closeButtonText: {
    color: '#000000ff',
    fontSize: 16,
    fontFamily: 'Segoe UI',
    fontWeight: '600',
  },
  message: {
    fontSize: 18,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 25,
    fontFamily: 'Segoe UI',
  },
  Greed: {
    width: '100%',
    maxWidth: 420,
  },
});