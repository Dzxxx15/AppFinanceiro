import {View, Text, StyleSheet, Image} from 'react-native';

 interface propsTempo{
        dolar:any,
        euro:any,
        cdi:any,
        selic:any,
    }

export default function Taxas({dolar, euro, cdi, selic} : propsTempo){
            
    

    return(
        <View style={styles.principal}>
                <Text style={styles.texto}>Dólar: {dolar}</Text>
                <Text style={styles.texto}>Euro: {euro}</Text>
                <Text style={styles.texto}>CDI: {cdi}</Text>
                <Text style={styles.texto}>Selic: {selic}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    principal:{
        width:'80%',
        borderWidth:2,
        borderRadius:30,
        padding:20,
        margin:20
    },
    texto:{
        fontSize:20
    },
    imagem:{
        width:80,
        height:80,
    },
    images:{
        flexDirection:'row',
        marginLeft:53
    }
});