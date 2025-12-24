import { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity} from 'react-native';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";
import { CartContext } from '../../context/CartContext';

export default function CartScreen() {
  const { isDesktop } = useResponsive();

  interface CartItem {
    id: string;
    eventId: string | number;
    title: string;
    performer?: string;
    date: string;
    time?: string;
    place: string;
    row: string;
    seat: number;
    price1: number;
    price2?: number;
  }
  const { cartItems, getTotalPrice, removeFromCart, clearCart, Byu } = useContext(CartContext);
  console.log('🛒 В корзине сейчас:', cartItems.length, 'шт');
  console.log('📋 Содержимое:', cartItems);

  const handleDelete = (id) => {
    removeFromCart(id);
  };

  const handleClearAll = () => {
    clearCart();
  };

  const Buy = () => {
    Byu();
  };
  
  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      <ScrollView style={styles.scrollView}>
        <View style={[styles.content, isDesktop && styles.contentDesktop]}>          
          {cartItems.length === 0 ? (
            <Text style={styles.empty}>Корзина пуста</Text>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <View key={item.id} style={styles.cartItem}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle}>
                      {index + 1}. {item.title}
                    </Text>
                    <Text style={styles.itemText}>
                      Ряд: {item.row}, Место: {item.seat}
                    </Text>
                    <Text style={styles.itemText}>
                      Цена: {item.price1} ₽
                    </Text>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => handleDelete(item.id)}
                  >
                    <Text style={styles.deleteButtonText}>Удалить</Text>
                  </TouchableOpacity>
                </View>
              ))}

              {/*Всего*/}
              <Text style={styles.total}>
                  Итого: {getTotalPrice()} ₽ ({cartItems.length} шт)
                </Text>
                
              <View style={styles.footer}>
                {/*Купить*/}
                <TouchableOpacity 
                  style={styles.BuyAll}
                  onPress={Buy}
                >
                  <Text style={styles.clearAllText}>Купить</Text>
                </TouchableOpacity>

                {/*Удалить всё*/}
                <TouchableOpacity 
                  style={styles.clearAllButton}
                  onPress={handleClearAll}
                >
                  <Text style={styles.clearAllText}>Удалить всё</Text>
                </TouchableOpacity>
              </View>
            </>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  contentDesktop: {
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 40,
  },
  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#666',
  },
  cartItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#000000ff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#d4322aff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 15,
    minWidth: 80,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    marginTop: 20,
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    color: '#000000ff',
    marginTop: 10,
    marginBottom: 10,
  },
  BuyAll: {
    backgroundColor: '#000000ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 5,
  },
  clearAllButton: {
    backgroundColor: '#d4322aff',
    padding: 15,
    borderRadius: 8,
  },
  clearAllText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});