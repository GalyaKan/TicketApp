import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator} from "react-native";
import { useRouter } from 'expo-router';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";
import EventCard from '../../components/EventCard';

export default function ConcertScreen() {
  const { isDesktop } = useResponsive();
  const router = useRouter();
  const [concerts, setConcerts] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://192.168.1.101:3001/events`)
      .then(res => res.json())
      .then(allEvents => {
        const concerts = allEvents.filter(event => event.type === 'concert');
        setConcerts(concerts);
        setLoading(false);
      })
      .catch(err => {
        console.error('Ошибка загрузки:', err);
        setLoading(false);
      });
  }, []);

  const handleBuy = (event: EventItem) => {
    router.push(`/concert/${event.id}`);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Загрузка концертов...</Text>
        </View>
      </View>
    );
  }

  interface EventItem {
    id: string | number;
    type: 'concert';
    title: string;
    date: string;
  }
  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      
      <ScrollView style={styles.scrollView}>
        <View style={[styles.content, isDesktop && styles.contentDesktop]}>
          <Text style={styles.title}>Концерты</Text>
          
          {concerts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Концертов пока нет</Text>
              <Text style={styles.emptySubtext}>Скоро появятся новые мероприятия</Text>
            </View>
          ) : (
            <View style={styles.concertsGrid}>
              {concerts.map(event => (
                <EventCard 
                  key={event.id}
                  event={event}
                  onBuyPress={handleBuy}
                />
              ))}
            </View>
          )}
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  contentDesktop: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 40,
  },
  title: {
    fontFamily: 'Segoe UI',
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
    color: "#2c3e50",
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999',
  },
  concertsGrid: {
    justifyContent: "center",
    alignItems: "center",
    margin: -10,
  },
});