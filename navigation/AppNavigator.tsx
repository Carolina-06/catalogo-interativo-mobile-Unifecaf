import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import LoginScreen from '../screens/LoginScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import ProductsTabs, { LogoutButton } from './ProductsTabs';
import type { RootState } from '../store/store';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

  return (
    <Stack.Navigator>
      {!isLoggedIn ? (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen
            name="Produtos"
            component={ProductsTabs}
            options={{ title: 'Catálogo', headerRight: () => <LogoutButton /> }}
          />
          <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Detalhes' }} />
        </>
      )}
    </Stack.Navigator>
  );
}