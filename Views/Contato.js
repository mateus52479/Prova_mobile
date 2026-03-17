import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Titulo from '../componentes/Titulo';
import { Button, TextInput } from 'react-native-web';

export default function Contato() {
    return (
        <View style={styles.container}>
             <Titulo/>
             <TextInput style={styles.inputTxt} placeholder='Digite seu nome'></TextInput>
             <TextInput style={styles.inputTxt} placeholder='Digite seu email'></TextInput>
             <TextInput style={styles.inputTxt} placeholder='Digite uma mensagem'></TextInput>
             <Button title='ENVIAR'></Button>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    inputTxt: {
        fontSize: 30,
        justifyContent: 'center',
        borderWidth:1
    }
})