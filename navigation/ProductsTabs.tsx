import React from 'react';
import { TouchableOpacity, Text, Alert } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import MasculinoScreen from '../screens/MasculinoScreen';
import FemininoScreen from '../screens/FemininoScreen';

const Tab = createMaterialTopTabNavigator();

export function LogoutButton() {
  const dispatch = useDispatch();
  function confirmar() {
    Alert.alert('Sair', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  }
  return (
    <TouchableOpacity onPress={confirmar} style={{ marginRight: 16 }}>
      <Text style={{ color: '#d32f2f', fontWeight: '600' }}>Sair</Text>
    </TouchableOpacity>
  );
}

export default function ProductsTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#1a1a2e',
        tabBarIndicatorStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Tab.Screen name="Masculino" component={MasculinoScreen} />
      <Tab.Screen name="Feminino" component={FemininoScreen} />
    </Tab.Navigator>
  );
}