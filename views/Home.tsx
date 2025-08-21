import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {
    useNavigation,
  } from '@react-navigation/native';
import api from '../componentes/api';
import Taxas from '../componentes/Taxas';


export default function Home(){

    async function buscaDados() {
    const response = await api.get('finance?key=https://api.hgbrasil.com/finance?key=de3aa1d2');
    console.log(response.data.results);
}

    const navigation = useNavigation();
    return(
        <View style={styles.bloco}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />

                <Text style={styles.Texto}>Seja bem Vindo</Text>

                <TouchableOpacity 
                    style={styles.btn}
                    onPress={()=>navigation.navigate('Financiamento' as never)}
                >
                    <Text style={styles.textoBtn}>Financeiro</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.btn}
                    onPress={()=>navigation.navigate('Investimento' as never)}
                >
                    <Text style={styles.textoBtn}>Investimento</Text>
                </TouchableOpacity>
        </View>
    );
} 

const styles = StyleSheet.create({
    bloco:{
        flex:1,
        alignItems:'center',
        justifyContent:'center'
    },
    Texto:{
        fontSize:30
    },
    btn:{
       backgroundColor:"#5599AA",
       width:'80%',
       padding:10,
       marginBottom:20,
       marginTop: 20,
       borderRadius:20
    },
    textoBtn:{
        color:"#FFF",
        fontSize:30,
        textAlign:'center'
    },
    logo:{

    }

});