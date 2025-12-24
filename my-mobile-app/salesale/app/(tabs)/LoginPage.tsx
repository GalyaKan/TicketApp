import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from '@react-navigation/native';
import DesktopTabs from "../../components/DesktopTabs";
import { useResponsive } from "../../hooks/useResponsive";
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { isDesktop } = useResponsive();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { login } = useAuth();
  
  const handleSubmit = async () => {
    setError('');
    
    if (!username.trim() || !password.trim()) {
      setError('Пожалуйста, заполните все поля');
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await fetch('http://192.168.1.101:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        login(data.role);

        if (data.role === 'admin') {
            navigation.navigate('AdminPanel');
        } else {
            navigation.navigate('UserDashboard');
        }

        setUsername('');
        setPassword('');
        Alert.alert('Успех', 'Вход выполнен успешно!');
        } else {
        setError(data.message || 'Ошибка входа');
      }
    } catch (err) {
      console.error('Ошибка при входе:', err);
      setError('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[
          styles.formContainer, 
          isDesktop && styles.formContainerDesktop
        ]}>
          <Text style={[
            styles.title, 
            isDesktop && styles.titleDesktop
          ]}>Вход</Text>
          
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Имя пользователя</Text>
            <TextInput
              style={[
                styles.textInput,
                isDesktop && styles.textInputDesktop,
                error && styles.textInputError
              ]}
              placeholder="Введите имя пользователя"
              placeholderTextColor="#999"
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                if (error) setError('');
              }}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Пароль</Text>
            <TextInput
              style={[
                styles.textInput,
                isDesktop && styles.textInputDesktop,
                error && styles.textInputError
              ]}
              placeholder="Введите пароль"
              placeholderTextColor="#999"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (error) setError('');
              }}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
              onSubmitEditing={handleSubmit}
            />
          </View>
          
          <TouchableOpacity 
            style={[
              styles.button,
              isDesktop && styles.buttonDesktop,
              loading && styles.buttonDisabled
            ]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={[
              styles.buttonText,
              isDesktop && styles.buttonTextDesktop
            ]}>
              {loading ? 'Вход...' : 'Войти'}
            </Text>
          </TouchableOpacity>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  formContainer: {
    padding: 20,
  },
  formContainerDesktop: {
    maxWidth: 450,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontFamily: 'Segoe UI',
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#2c3e50",
  },
  titleDesktop: {
    fontSize: 36,
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Segoe UI',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: "#2c3e50",
  },
  textInput: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#000",
    fontFamily: 'Segoe UI',
  },
  textInputDesktop: {
    width: 350,
    alignSelf: 'center',
    height: 54,
    fontSize: 17,
  },
  textInputError: {
    borderColor: '#e74c3c',
    borderWidth: 2,
  },
  errorContainer: {
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  errorText: {
    color: '#e74c3c',
    fontFamily: 'Segoe UI',
    fontSize: 14,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: "#007AFF",
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonDesktop: {
    width: 350,
    alignSelf: 'center',
    height: 56,
    backgroundColor: "#000000",
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
    shadowOpacity: 0,
  },
  buttonText: {
    fontFamily: 'Segoe UI',
    fontSize: 17,
    fontWeight: '600',
    color: "#fff",
  },
  buttonTextDesktop: {
    fontSize: 18,
  },
});