import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { getProductById, formatarPrecoBRL } from '../services/api';

export default function ProductDetailScreen({ route }: any) {
  const { id } = route.params;
  const [produto, setProduto] = useState<any>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      const data = await getProductById(id);
      setProduto(data);
    } catch (e) {
      setErro('Não foi possível carregar os detalhes.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => { carregar(); }, [id]);

  if (carregando) {
    return <View style={styles.centro}><ActivityIndicator size="large" color="#1a1a2e" /></View>;
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erroTexto}>{erro}</Text>
        <TouchableOpacity style={styles.botao} onPress={carregar}>
          <Text style={styles.botaoTexto}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Image source={{ uri: produto.thumbnail }} style={styles.imagem} />
      <View style={{ padding: 20 }}>
        <Text style={styles.nome}>{produto.title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
          <Text style={styles.preco}>{formatarPrecoBRL(produto.price)}</Text>
          {produto.discountPercentage ? (
            <Text style={styles.desconto}>  -{Math.round(produto.discountPercentage)}% OFF</Text>
          ) : null}
        </View>
        <Text style={styles.secao}>Descrição</Text>
        <Text style={styles.descricao}>{produto.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  imagem: { width: '100%', height: 300, backgroundColor: '#f2f2f2' },
  nome: { fontSize: 22, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 8 },
  preco: { fontSize: 24, fontWeight: 'bold', color: '#1a1a2e' },
  desconto: { fontSize: 14, color: '#2e7d32', fontWeight: '600' },
  secao: { fontSize: 16, fontWeight: '600', marginBottom: 6, color: '#1a1a2e' },
  descricao: { fontSize: 14, color: '#444', lineHeight: 20 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  erroTexto: { color: '#d32f2f', textAlign: 'center', marginBottom: 12 },
  botao: { backgroundColor: '#1a1a2e', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  botaoTexto: { color: '#fff', fontWeight: '600' },
});