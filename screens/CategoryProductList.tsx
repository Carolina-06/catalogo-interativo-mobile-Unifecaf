import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, Image,
} from 'react-native';
import { getProductsByCategory, formatarPrecoBRL } from '../services/api';

type Categoria = { key: string; label: string };
type Props = { categories: Categoria[]; onSelectProduct: (id: number) => void };

export default function CategoryProductList({ categories, onSelectProduct }: Props) {
  const [categoriaAtiva, setCategoriaAtiva] = useState(categories[0].key);
  const [produtos, setProdutos] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const carregarProdutos = useCallback(async (categoria: string) => {
    setCarregando(true);
    setErro(null);
    try {
      const data = await getProductsByCategory(categoria);
      setProdutos(data);
    } catch (e) {
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarProdutos(categoriaAtiva);
  }, [categoriaAtiva]);

  return (
    <View style={styles.container}>
      <View style={styles.chips}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.chip, categoriaAtiva === cat.key && styles.chipAtivo]}
            onPress={() => setCategoriaAtiva(cat.key)}
          >
            <Text style={[styles.chipTexto, categoriaAtiva === cat.key && styles.chipTextoAtivo]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {carregando && (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#1a1a2e" />
        </View>
      )}

      {!carregando && erro && (
        <View style={styles.centro}>
          <Text style={styles.erroTexto}>{erro}</Text>
          <TouchableOpacity style={styles.botao} onPress={() => carregarProdutos(categoriaAtiva)}>
            <Text style={styles.botaoTexto}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      )}

      {!carregando && !erro && (
        <FlatList
          data={produtos}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={{ padding: 6 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => onSelectProduct(item.id)}>
              <Image source={{ uri: item.thumbnail }} style={styles.imagem} />
              <Text style={styles.nome} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.preco}>{formatarPrecoBRL(item.price)}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', padding: 8, backgroundColor: '#fff' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0', margin: 4 },
  chipAtivo: { backgroundColor: '#1a1a2e' },
  chipTexto: { fontSize: 13, color: '#333' },
  chipTextoAtivo: { color: '#fff', fontWeight: '600' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  erroTexto: { color: '#d32f2f', textAlign: 'center', marginBottom: 12 },
  botao: { backgroundColor: '#1a1a2e', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  botaoTexto: { color: '#fff', fontWeight: '600' },
  card: { flex: 1, margin: 6, backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: '#eee', padding: 8 },
  imagem: { width: '100%', height: 120, backgroundColor: '#f2f2f2', borderRadius: 6, marginBottom: 6 },
  nome: { fontSize: 13, fontWeight: '600', color: '#1a1a2e', minHeight: 34 },
  preco: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', marginTop: 4 },
});