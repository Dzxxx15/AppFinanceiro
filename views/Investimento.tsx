import {View, Text, TouchableOpacity, StyleSheet, Image,} from 'react-native';

export default function Investimento(){
    return(
        <View style={styles.bloco}>
              <Image source={require('../assets/logo.png')} style={styles.logo} />

              <TouchableOpacity
                style={styles.btn} >
                <Text style={styles.textoBtn}>Calcular Investimento</Text>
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
