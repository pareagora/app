import React, { useState, useEffect, useContext } from 'react'
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Modal, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import CalendarPicker from 'react-native-calendar-picker'
import moment from 'moment'
import TecladoNumerico from '../src/components/TecladoNumerico'


const CustoMacoScreen = ({ navigation, route }) => {

    const { formatNumber, storeObject, getObject } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [valor, setValor] = useState('0,00')

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            let CustoMaco = await getObject('@CustoMaco')
            if (CustoMaco) {
                setValor(CustoMaco)
            }
            setLoading(false)
        })
        return unsubscribe
    }, [navigation])

    const updateResult = async r => {
        r = r / 100
        let value = formatNumber(r)
        setValor(value)
        await storeObject('@CustoMaco', value.toString())
    }

    const handleContinue = async () => {
        const data = await getObject('@dataParar')
        const inputDate = new Date(data);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (inputDate < today) {
            navigation.navigate('ResultadoScreen')
        } else {
            navigation.navigate('ResultadoScreen')
        }
    }


    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.wrapperContent, { paddingTop: 40 }]}>
                <TouchableOpacity
                    style={styles.lineReturn}
                    onPress={() => navigation.navigate('MacoScreen')}
                >
                    <Ionicons name='arrow-back-circle-outline' size={30} />
                </TouchableOpacity>
                <Animatable.Image
                    delay={300}
                    animation="flipInY"
                    style={styles.wrapperWelcome}
                    source={require('../src/assets/revenue.png')}
                />
            </View>

            <View style={styles.wrapperSelect}>
                <View>
                    <Text style={[styles.heading, { textAlign: 'center' }]}>Qual é o preço do seu maço de cigarros?</Text>
                </View>

                <View>
                    <Text style={styles.heading}>R$ {valor}</Text>
                </View>
                {valor == '0,00' ?
                    <>
                        <TouchableOpacity
                            style={[styles.btnDisabled, { marginTop: 20 }]}
                        >
                            <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Continuar</Text>
                        </TouchableOpacity>
                    </> :
                    <>
                        <TouchableOpacity
                            style={[styles.btnGreenLight, { marginTop: 20 }]}
                            onPress={handleContinue}
                        >
                            <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Continuar</Text>
                        </TouchableOpacity>
                    </>}
            </View>
            <TecladoNumerico handleResult={updateResult} />
        </SafeAreaView>
    );
}
export default CustoMacoScreen

