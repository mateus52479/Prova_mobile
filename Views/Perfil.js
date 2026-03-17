import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Titulo from '../componentes/Titulo';

export default function Perfil() {
    return (
        <View style={styles.container}>
            <Titulo />
            <Image style={styles.fotoPerfil}
                source={require('../Image/sandro.jpg')} />
            <Text style={styles.textinho}>Sandro curió - 38 anos</Text>
            <Text style={styles.textinho}>Matematico</Text>
            <Text style={styles.textinho}>Sandro Curió é um renomado professor de matemática e influenciador educacional brasileiro, conhecido por sua didática diferenciada e popularidade nas redes sociais</Text>

            <View style={styles.fotoAtividades}>
                <Image style={styles.fotoAtividades} source={require('../Image/sandroTrabaia1.jpg')}></Image>
                <Image style={styles.fotoAtividades} source={require('../Image/sandroTrabaia2.jpg')}></Image>
            </View>
            <View style={styles.fotoAtividades}>
                <Image style={styles.fotoAtividades} source={require('../Image/sandroTrabaia3.jpg')}></Image>
                <Image style={styles.fotoAtividades} source={require('../Image/sandroTrabaia4.jpg')}></Image>
            </View>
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

    fotoPerfil: {
        width: 200,
        height: 200,
        alignItens: 'center',
        justifyContent: 'center'
    },

    fotoAtividades:{
        flexDirection: 'row',
        justifyContent: 'center',
        width: 120,
        height: 120
    },

    textinho: {
        fontSize: 20,
        justifyContent: 'center',
        alignItems: 'center'
    }


});