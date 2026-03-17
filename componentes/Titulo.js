import { StyleSheet, Text, View } from 'react-native';


export default function Titulo() {
    return (
        <View style={styles.containerTxt}>
              <Text style={styles.marca}>Sandro APP</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    containerTxt: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    marca: {
        flex: 1,
        fontSize: 60,
        fontFamily: 'comic sans'
    }


})