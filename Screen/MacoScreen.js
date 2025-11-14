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


const MacoSCreen = ({ navigation, route }) => {

    const { storeObject,getObject } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [quantidade, setQuantidade] = useState('0')

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            let QtdMaco = await getObject('@QtdMaco')
            if(QtdMaco)
            {
                setQuantidade(QtdMaco)
            }
            setLoading(false)
        })
        return unsubscribe

    }, [navigation])

    const updateResult = async r => {
        setQuantidade(r)
        await storeObject('@QtdMaco',r.toString())
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.wrapperContent, { paddingTop: 40 }]}>
                <TouchableOpacity
                    style={styles.lineReturn}
                    onPress={() => navigation.navigate('QuantosScreen')}
                >
                    <Ionicons name='arrow-back-circle-outline' size={30} />
                </TouchableOpacity>
                <Animatable.Image
                    delay={300}
                    animation="flipInY"
                    style={styles.wrapperWelcome}
                    source={require('../src/assets/maco.png')}
                />
            </View>

            <View style={styles.wrapperSelect}>
                <View>
                    <Text style={[styles.heading, { textAlign: 'center' }]}>Quantos Cigarros tem em cada maço?</Text>
                </View>

                <View>
                    <Text style={styles.heading}>{quantidade}</Text>
                </View>
                {quantidade == 0 ?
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
                            onPress={() => navigation.navigate('CustoMacoScreen')}
                        >
                            <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Continuar</Text>
                        </TouchableOpacity>
                    </>}
            </View>
            <TecladoNumerico handleResult={updateResult} />
        </SafeAreaView>
    );
}
export default MacoSCreen

