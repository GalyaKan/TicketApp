import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TextInput,
  TouchableOpacity, Alert, Modal, Platform
} from "react-native";
import { Calendar } from 'react-native-calendars';
import { Picker as RNPicker } from '@react-native-picker/picker';
import DesktopTabs from "../components/DesktopTabs";
import { useResponsive } from "../hooks/useResponsive";
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
  const { isDesktop } = useResponsive();
  const navigation = useNavigation();
  const { role } = useAuth();
  const [showCalendar, setShowCalendar] = useState(false);

  const [formData, setFormData] = useState({
    type: 'concert',
    age: '',
    performer: '',
    title: '',
    place: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    price1: '',
    price2: '',
  });


  if (role !== 'admin') {
    return (
      <View style={styles.container}>
        {isDesktop && <DesktopTabs />}
        <View style={styles.accessDenied}>
          <Text style={styles.accessDeniedText}>У вас нет доступа к этой странице.</Text>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Назад</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleChange = (name, value) => {
    if (name === 'type' && value === 'cinema') {
      setFormData(prev => ({ ...prev, [name]: value, performer: '' }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleDateSelect = (day) => {
    setFormData(prev => ({ ...prev, date: day.dateString }));
    setShowCalendar(false);
  };

  const formatDateDisplay = (dateString) => {
    if (!dateString) return 'Выберите дату';
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('ru-RU', options);
  };

  const validateTime = (time) => {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
  };

  const handleSubmit = async () => {
    if (!formData.age.trim() || !formData.title.trim() || !formData.place.trim()) {
      Alert.alert('Ошибка', 'Пожалуйста, заполните все обязательные поля');
      return;
    }

    if (formData.type === 'concert' && !formData.performer.trim()) {
      Alert.alert('Ошибка', 'Для концерта необходимо указать исполнителя');
      return;
    }

    if (!formData.time.trim() || !validateTime(formData.time)) {
      Alert.alert('Ошибка', 'Введите время в формате ЧЧ:ММ (например, 19:00)');
      return;
    }

    if (!formData.date || isNaN(new Date(formData.date).getTime())) {
      Alert.alert('Ошибка', 'Некорректная дата');
      return;
    }

    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      Alert.alert('Ошибка', 'Дата не может быть в прошлом');
      return;
    }

    const extractNumberFromPrice = (priceString) => {
        if (!priceString) return 0;
        const numberMatch = priceString.toString().match(/\d+/);
        return numberMatch ? parseInt(numberMatch[0]) : 0;
    };
    const price1Number = Number(formData.price1);
    const price2Number = formData.type === 'cinema' ? 0 : Number(formData.price2);

    const eventData = {
      type: formData.type,
      age: formData.age.trim(),
      performer: formData.type === 'cinema' ? '' : formData.performer.trim(),
      title: formData.title.trim(),
      place: formData.place.trim(),
      date: formData.date,
      time: formData.time.trim(),
      price1: price1Number,
      price2: price2Number,
    };

    console.log('Отправка данных на сервер:', eventData);

    try {
      const response = await fetch('http://192.168.1.101:3001/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData)
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при добавлении события');
      }

      Alert.alert('Успех', 'Событие успешно добавлено!');
      
      setFormData({
        type: 'concert',
        age: '',
        performer: '',
        title: '',
        place: '',
        date: new Date().toISOString().split('T')[0],
        time: '19:00',
        price1: '',
        price2: '',
      });

    } catch (err) {
      console.error('Ошибка:', err);
      Alert.alert('Ошибка', err.message || 'Не удалось добавить событие');
    }
  };

  return (
    <View style={styles.container}>
      {isDesktop && <DesktopTabs />}
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[
          styles.formContainer,
          isDesktop && styles.formContainerDesktop
        ]}>
          <Text style={[
            styles.title,
            isDesktop && styles.titleDesktop
          ]}>Панель администратора</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Тип события *</Text>
            <View style={styles.pickerContainer}>
              <RNPicker
                selectedValue={formData.type}
                onValueChange={(value) => handleChange('type', value)}
                style={styles.picker}
              >
                <RNPicker.Item label="Концерт" value="concert" />
                <RNPicker.Item label="Кино" value="cinema" />
              </RNPicker>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Возрастное ограничение *</Text>
            <TextInput
              style={[
                styles.input,
                isDesktop && styles.inputDesktop
              ]}
              placeholder="Например: 12+, 16+, 18+"
              value={formData.age}
              onChangeText={(text) => handleChange('age', text)}
              keyboardType="default"
            />
          </View>

          {formData.type !== 'cinema' && (
            <View style={styles.formGroup}>
              <Text style={styles.label}>Исполнитель *</Text>
              <TextInput
                style={[
                  styles.input,
                  isDesktop && styles.inputDesktop
                ]}
                placeholder="Имя исполнителя или группы"
                value={formData.performer}
                onChangeText={(text) => handleChange('performer', text)}
              />
            </View>
          )}

          <View style={styles.formGroup}>
            <Text style={styles.label}>Название события *</Text>
            <TextInput
              style={[
                styles.input,
                isDesktop && styles.inputDesktop
              ]}
              placeholder="Название концерта или фильма"
              value={formData.title}
              onChangeText={(text) => handleChange('title', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Место проведения *</Text>
            <TextInput
              style={[
                styles.input,
                isDesktop && styles.inputDesktop
              ]}
              placeholder="Зал, стадион, кинотеатр"
              value={formData.place}
              onChangeText={(text) => handleChange('place', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Дата события *</Text>
            <TouchableOpacity
              style={[
                styles.dateButton,
                isDesktop && styles.dateButtonDesktop
              ]}
              onPress={() => setShowCalendar(true)}
            >
              <Text style={styles.dateButtonText}>
                {formatDateDisplay(formData.date)}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Время начала *</Text>
            <TextInput
              style={[
                styles.input,
                isDesktop && styles.inputDesktop,
                !validateTime(formData.time) && formData.time ? styles.inputError : null
              ]}
              placeholder="ЧЧ:ММ (например, 19:00)"
              value={formData.time}
              onChangeText={(text) => handleChange('time', text)}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
            />
            {formData.time && !validateTime(formData.time) && (
              <Text style={styles.errorText}>Формат: ЧЧ:ММ (24 часа)</Text>
            )}
            <Text style={styles.hintText}>Введите время в 24-часовом формате</Text>
          </View>

        <View style={styles.formGroup}>
            <Text style={styles.label}>Цена 1 *</Text>
            <TextInput
            style={[
                styles.input,
                isDesktop && styles.inputDesktop
            ]}
            placeholder="Цена 1"
            value={formData.price1}
            onChangeText={(text) => handleChange('price1', text)}
            keyboardType="numeric" 
            />
        </View>

          {formData.type !== 'cinema' && (
            <View style={styles.formGroup}>
              <Text style={styles.label}>Цена 2 *</Text>
              <TextInput
                style={[
                  styles.input,
                  isDesktop && styles.inputDesktop
                ]}
                placeholder="Цена 2"
                value={formData.price2}
                onChangeText={(text) => handleChange('price2', text)}
                keyboardType="numeric" 
              />
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.submitButton,
              isDesktop && styles.submitButtonDesktop
            ]}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Добавить событие</Text>
          </TouchableOpacity>

          <Text style={styles.requiredNote}>* Обязательные поля</Text>
        </View>
      </ScrollView>

      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCalendar(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[
            styles.calendarContainer,
            isDesktop && styles.calendarContainerDesktop
          ]}>
            <Calendar
              onDayPress={handleDateSelect}
              markedDates={{
                [formData.date]: {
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
                textDayFontSize: 16,
                textMonthFontSize: 18,
              }}
              minDate={new Date().toISOString().split('T')[0]}
            />
            <TouchableOpacity
              style={styles.closeCalendarButton}
              onPress={() => setShowCalendar(false)}
            >
              <Text style={styles.closeCalendarButtonText}>Закрыть</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingVertical: 20,
  },
  accessDenied: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  accessDeniedText: {
    fontSize: 18,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Segoe UI',
  },
  backButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Segoe UI',
  },
  formContainer: {
    padding: 20,
  },
  formContainerDesktop: {
    maxWidth: 600,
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
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Segoe UI',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: "#2c3e50",
  },
  input: {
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
  inputDesktop: {
    width: '100%',
  },
  inputError: {
    borderColor: '#e74c3c',
    borderWidth: 2,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  picker: {
    height: 52,
    width: '100%',
  },
  dateButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  dateButtonDesktop: {
    width: '100%',
  },
  dateButtonText: {
    fontSize: 16,
    color: "#000",
    fontFamily: 'Segoe UI',
  },
  submitButton: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    backgroundColor: "#27ae60",
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
    shadowColor: '#27ae60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonDesktop: {
    width: '100%',
  },
  submitButtonText: {
    fontFamily: 'Segoe UI',
    fontSize: 18,
    fontWeight: '600',
    color: "#fff",
  },
  requiredNote: {
    fontFamily: 'Segoe UI',
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: 'center',
    marginTop: 10,
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Segoe UI',
  },
  hintText: {
    color: '#7f8c8d',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Segoe UI',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  calendarContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  calendarContainerDesktop: {
    maxWidth: 500,
  },
  closeCalendarButton: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 10,
  },
  closeCalendarButtonText: {
    color: '#3498db',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Segoe UI',
  },
});