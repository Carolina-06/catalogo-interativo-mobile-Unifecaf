import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const CATEGORIES = {
  masculino: [
    { key: 'mens-shirts', label: 'Camisas' },
    { key: 'mens-shoes', label: 'Sapatos' },
    { key: 'mens-watches', label: 'Relógios' },
  ],
  feminino: [
    { key: 'womens-bags', label: 'Bolsas' },
    { key: 'womens-dresses', label: 'Vestidos' },
    { key: 'womens-jewellery', label: 'Joias' },
    { key: 'womens-shoes', label: 'Sapatos' },
    { key: 'womens-watches', label: 'Relógios' },
  ],
};

export async function getProductsByCategory(category: string) {
  const response = await api.get(`/products/category/${category}`);
  return response.data.products;
}

export async function getProductById(id: number) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}

// Conversão aproximada só para exibição (a API não fornece valores em BRL)
export function formatarPrecoBRL(precoUSD: number) {
  const cotacao = 5.4; // valor aproximado do dólar, pode ajustar
  const valorBRL = precoUSD * cotacao;
  return `R$ ${valorBRL.toFixed(2).replace('.', ',')}`;
}
export default api;    