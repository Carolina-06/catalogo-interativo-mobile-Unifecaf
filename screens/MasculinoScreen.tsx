import React from 'react';
import { useNavigation } from '@react-navigation/native';
import CategoryProductList from './CategoryProductList';
import { CATEGORIES } from '../services/api';

export default function MasculinoScreen() {
  const navigation = useNavigation<any>();
  return (
    <CategoryProductList
      categories={CATEGORIES.masculino}
      onSelectProduct={(id) => navigation.navigate('ProductDetail', { id })}
    />
  );
}