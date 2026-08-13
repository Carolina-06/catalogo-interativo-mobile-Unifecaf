import React from 'react';
import { useNavigation } from '@react-navigation/native';
import CategoryProductList from './CategoryProductList';
import { CATEGORIES } from '../services/api';

export default function FemininoScreen() {
  const navigation = useNavigation<any>();
  return (
    <CategoryProductList
      categories={CATEGORIES.feminino}
      onSelectProduct={(id) => navigation.navigate('ProductDetail', { id })}
    />
  );
}