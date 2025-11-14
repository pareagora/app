import React, { useState, useEffect, useContext } from 'react'
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Modal, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context';
import CalendarPicker from 'react-native-calendar-picker'
import moment from 'moment'


const PrimeiroMesScreen = ({ navigation, route }) => {

    const [loading, setLoading] = useState(true)
    const [data, setData] = useState(moment().format('LL'))
    const [customSelected, setCustomSelected] = useState([{ "date": "", "style": { "backgroundColor": "#66ff33" } }])
    const [reset, setReset] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [days, setDays] = useState(null)
    const [saving, setSaving] = useState(null)
    const [quantidade, setQuantidade] = useState(null)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            let daysOff = 1
            let savings = 2
            let quantia = 5

            setDays(daysOff)
            setSaving(savings)
            setQuantidade(quantia)
            setLoading(false)
            console.log('')
        })
        return unsubscribe

    }, [navigation])

    const onDateChange = async (data) => {
        setData(moment(data).format('LL'))
        let customDatesStyles = [{
            date: data,
            style: { backgroundColor: '#66ff33' },
        }]
        setCustomSelected(customDatesStyles)
    }

    if (loading) {
        return (
            <View style={styles.containerLoading}>
                <ActivityIndicator size="large" color="#FFF" />
            </View>
        )
    }

    return (
        <SafeAreaView style={[styles.container]}>
            <ScrollView style={{ width: '90%' }}>
                <View style={[styles.wrapperContent, { paddingTop: 40 }]}>
                    <TouchableOpacity
                        style={styles.lineReturn}
                        onPress={() => navigation.navigate('CustoMacoScreen')}
                    >
                        <Ionicons name='arrow-back-circle-outline' size={30} />
                    </TouchableOpacity>
                </View>

                <View style={{ width: '100%', flex: 1, alignItems: 'center' }}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/clock.png')}
                    />
                    <Text style={styles.label}>10 horas e 30 minutos</Text>

                    <View style={{
                         flexDirection: 'column', alignItems: 'flex-start',
                        width: '100%'
                    }}>

                        <View style={{ flex: 1, flexDirection: 'row' }}>
                            <View style={styles.bloqueto}>
                                <Ionicons name='heart-circle-sharp' size={30} />
                                <Text style={[styles.label, { color: '#52D094', paddingTop: 10 }]}>1 dia 10h 22min</Text>
                            </View>
                            <View style={styles.bloqueto}>
                                <Ionicons name='cash-outline' size={30} />
                                <Text style={[styles.label, { color: '#52D094', paddingTop: 10 }]}>R$ 456,78</Text>
                                <Text>Valor Economizado</Text>
                            </View>
                        </View>

                        <View style={{ flex: 1, flexDirection: 'row' }}>
                            <View style={styles.bloqueto}>
                                <Ionicons name='time-outline' size={30} />
                                <Text style={[styles.label, { color: '#52D094', paddingTop: 10 }]}>34 dias de vida recuperada</Text>
                            </View>
                            <View style={styles.bloqueto}>
                                <Ionicons name='logo-no-smoking' size={30} />
                                <Text style={[styles.label, { color: '#52D094', paddingTop: 10 }]}>89</Text>
                                <Text>Cigarros não fumados</Text>
                            </View>
                        </View>

                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
export default PrimeiroMesScreen

