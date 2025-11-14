import React, { useState, useEffect, useContext } from 'react'
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context';
import OverlayComponent from '../src/components/OverlayComponent'

const WelcomeScreen = ({ navigation, route }) => {

    const { checkLogin, getObject, token } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            setLoading(false)
        })
        return unsubscribe

    }, [navigation])

    const handleSelect = async () => {
        setVisible(true)
        const data = await getObject('@dataParar')
        const qtos = await getObject('@QtdDia')
        const qtd = await getObject('@QtdMaco')
        const custoMaco = await getObject('@CustoMaco')

        if (data !== null && qtos !== null && qtd !== null && custoMaco !== null) {
            const data = await getObject('@dataParar')
            const inputDate = new Date(data);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            navigation.navigate('ResultadoScreen')
        } else {
            navigation.navigate('StartScreen')
        }
        setVisible(false)
    }

    return (
        <SafeAreaView style={styles.container}>
            <OverlayComponent visible={visible} />
            <View style={[styles.wrapperContent, { paddingTop: 40 }]}>
                <Animatable.Image
                    delay={300}
                    animation="flipInY"
                    style={styles.wrapperWelcome}
                    source={require('../src/assets/entrance.png')}
                />
            </View>
            <View style={styles.wrapperContent}>
                <Text style={[styles.heading, { textAlign: 'center' }]}>Seja Bem-vindo(a)! {'\n'}Vamos ter uma vida mais saudável?</Text>
                <TouchableOpacity
                    style={[styles.btnGreenLight, { marginTop: 20 }]}
                    onPress={handleSelect}
                >
                    <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Iniciar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.btnWhite}
                    onPress={() => navigation.navigate('LogarScreen')}
                >
                    <Text style={[styles.textSubmitWhite, { fontSize: 20, color: '#333' }]}>Entrar</Text>
                </TouchableOpacity>
                {/*<Text>Versão - 1.0.6 </Text>*/}
            </View>
        </SafeAreaView>
    );
}
export default WelcomeScreen

