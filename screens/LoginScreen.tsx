import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../store/slices/authSlice';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function validarEmail(valor: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  }

  function validarSenha(valor: string) {
    const temQuatroCaracteres = valor.length >= 4;
    const quantidadeNumeros = (valor.match(/[0-9]/g) || []).length;
    return temQuatroCaracteres && quantidadeNumeros >= 2;
  }

  function handleLogin() {
    if (!email.trim() || !senha.trim()) {
      setErro('Preencha e-mail e senha para continuar.');
      return;
    }

    if (!validarEmail(email)) {
      setErro('Informe um e-mail válido (ex: nome@email.com).');
      return;
    }

    if (!validarSenha(senha)) {
      setErro('A senha deve ter no mínimo 4 caracteres e conter ao menos 2 números.');
      return;
    }

    setErro('');
    // Login simulado: os dados do usuário ficam armazenados temporariamente
    // no Redux Toolkit (authSlice), disponíveis enquanto o app estiver aberto.
    dispatch(login({ email }));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo Interativo</Text>
      <Text style={styles.subtitulo}>Entre para ver os produtos</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      <TouchableOpacity style={styles.botao} onPress={handleLogin}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingHorizontal: 24, backgroundColor: '#fff' },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 4, color: '#1a1a2e' },
  subtitulo: { fontSize: 14, color: '#666', marginBottom: 32 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 12, fontSize: 16 },
  erro: { color: '#d32f2f', marginBottom: 12 },
  botao: { backgroundColor: '#1a1a2e', borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
});