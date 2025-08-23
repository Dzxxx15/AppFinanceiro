import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../componentes/Api';
import Taxas from '../componentes/Taxas';

export default function Home() {
  const [dolar, setDolar] = useState('');
  const [euro, setEuro] = useState('');
  const [cdi, setCdi] = useState('');
  const [selic, setSelic] = useState('');

  async function buscaDados() {
    try {
      const response = await api.get('finance?key=de3aa1d2');
      const resultados = response.data.results;

      setDolar(resultados.currencies.USD.buy);
      setEuro(resultados.currencies.EUR.buy);
      setCdi(resultados.taxes[0].cdi);
      setSelic(resultados.taxes[0].selic);
    } catch (error) {
      console.log('Erro ao buscar dados da API:', error);
    }
  }

  useEffect(() => {
    buscaDados();
  }, []);

   const navigation = useNavigation();

  return (
    <View style={styles.bloco}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />

      <Text style={styles.text}>Aplicativo Financeiro</Text>
      <Text style={styles.Texto}>Seja Bem Vindo</Text>

      <Taxas dolar={dolar} euro={euro} cdi={cdi} selic={selic} />

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Financiamento' as never)}
      >
        <Text style={styles.textoBtn}>Financeiro</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Investimento' as never)}
      >
        <Text style={styles.textoBtn}>Investimento</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Texto: {
    fontSize: 30,
  },
  btn: {
    backgroundColor: '#228B22',
    width: '80%',
    padding: 10,
    marginBottom: 20,
    marginTop: 20,
    borderRadius: 20,
  },
  textoBtn: {
    color: '#FFF',
    fontSize: 30,
    textAlign: 'center',
  },
  logo: {
    marginBottom: 35,
  },
  text: {
    marginBottom: 15,
    fontSize: 30,
  },
});
