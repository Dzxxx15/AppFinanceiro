import React, { useState } from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image, TextInput} from 'react-native';

export default function Financiamento(){
     const [valor, setValor] = useState<string>('');
    const [prazo, setPrazo] = useState<string>('');
  
  return(
        <View style={styles.bloco}>
          <Image source={require('../assets/logo.png')} style={styles.logo} />
          <Text style={styles.text}>Financiamento</Text>

          <Text style={styles.label}>Valor a ser financiado:</Text>
          <TextInput
            style={styles.input}
            value={valor}
            onChangeText={setValor}
            keyboardType="numeric" 
          />

          <Text style={styles.label}>Prazo:</Text>
          <TextInput
            style={styles.input}
            value={prazo}
            onChangeText={setPrazo}
            keyboardType="numeric" 
          />
            
          <TouchableOpacity
            style={styles.btn} >
            <Text style={styles.textoBtn}>Calcular Financiamento</Text>
          </TouchableOpacity>
            
        </View>
    )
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
    borderRadius: 30,
  },
  textoBtn: {
    color: '#FFF',
    fontSize: 24,
    textAlign: 'center',
  },
  logo: {
    marginBottom: 35,
  },
  text: {
    marginBottom: 15,
    fontSize: 30,
  }, 
  input:{
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    width: '85%',
    textAlign: 'left'   
  },
  label:{
    fontSize: 20,
    marginBottom:5,
    textAlign: 'left',   
    alignSelf: 'flex-start',
    marginLeft: 30
    
  }
});
