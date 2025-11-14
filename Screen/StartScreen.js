import React, { useState, useEffect, useContext } from 'react'
import { Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Modal, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context';
import CalendarPicker from 'react-native-calendar-picker'
import DateTimePicker from '@react-native-community/datetimepicker'
import moment from 'moment'
import { onChange } from 'react-native-reanimated';

const formatDateComponents = (date) => {
    const mDate = moment(date);
    const day = mDate.date().toString().padStart(2, '0');
    const month = (mDate.month() + 1).toString().padStart(2, '0'); // Mês (0-11)
    const year = mDate.year();
    const hours = mDate.hours().toString().padStart(2, '0');
    const minutes = mDate.minutes().toString().padStart(2, '0');
    const formatado = `${day}/${month}/${year} ${hours}h${minutes}min`;
    return { day, month, year, hours, minutes, formatado };
}



const StartScreen = ({ navigation, route }) => {

    const { storeObject, getObject, removeValue } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [data, setData] = useState(null)
    //const [hora, setHora] = useState(moment().format('HH:mm'))
    const [date, setDate] = useState(new Date())
    //const [hour, setHour] = useState(new Date())
    const [valor, setValor] = useState(new Date())
    const [mode, setMode] = useState('date')
    const [customSelected, setCustomSelected] = useState([{ "date": "", "style": { "backgroundColor": "#66ff33" } }])
    const [reset, setReset] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [show, setShow] = useState(false)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            let dataStop = await getObject('@dataParar')
            if (dataStop) {
                let tempDate = moment(dataStop)
                const formatted = formatDateComponents(tempDate)
                setData(formatted.formatado)
                setDate(tempDate.toDate())
            }
            setLoading(false)
        })
        return unsubscribe

    }, [navigation])

    const onDateChange = async (event, selectedDate) => {
        const currentDate = selectedDate || date
        setShow(false)

        const temp = moment(currentDate);
        const horaMais = moment();
        const horaAtual = horaMais.subtract(3, 'hours')

        temp.set({
            hour: horaAtual.hour(),
            minute: horaAtual.minute(),
            second: horaAtual.second(),
            millisecond: horaAtual.millisecond(),
        });
        const formatted = formatDateComponents(temp)

        setData(formatted.formatado)
        setDate(temp.toDate())
        await storeObject('@dataParar', moment(temp).format('YYYY-MM-DD HH:mm:ss'))
        return
    }



    const handleDateNow = async () => {

        const now = new Date();
        const optionsDate = { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' };
        const optionsTime = { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const date = now.toLocaleDateString('pt-BR', optionsDate);
        const time = now.toLocaleTimeString('pt-BR', optionsTime);
        const [day, month, year] = date.split('/');
        const [hours, minutes, seconds] = time.split(':');
        const isoDate = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
        //const dataFormatada = formatDateComponents(isoDate.toISOString())
        const data = year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds

        const dataEmFormato = formataData(isoDate.toISOString())

        console.log(isoDate.toISOString(), dataEmFormato,data)
        setData(dataEmFormato)
        //setDate(isoDate.toISOString())
        await storeObject('@dataParar', data)
    };

    const formataData = (dataString) => {
        // Converte a string de data em um objeto Date
        const value = new Date(dataString);

        const dia = String(value.getDate()).padStart(2, '0'); // Dia com dois dígitos
        const mes = String(value.getMonth() + 1).padStart(2, '0'); // Mês com dois dígitos (0-11)
        const ano = value.getFullYear(); // Ano
        const horas = String(value.getUTCHours()).padStart(2, '0'); // Horas com dois dígitos
        const minutos = String(value.getMinutes()).padStart(2, '0'); // Minutos com dois dígitos
        
        // Formata a data no formato desejado
        return `${dia}/${mes}/${ano} ${horas}h${minutos}min`;
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.wrapperContent, { paddingTop: 40 }]}>
                <TouchableOpacity
                    style={styles.lineReturn}
                    onPress={() => navigation.navigate('WelcomeScreen')}
                >
                    <Ionicons name='arrow-back-circle-outline' size={30} />
                </TouchableOpacity>
                <Animatable.Image
                    delay={300}
                    animation="flipInY"
                    style={styles.wrapperWelcome}
                    source={require('../src/assets/agenda.png')}
                />
            </View>

            <View style={styles.wrapperSelect}>
                <Text style={[styles.heading, { textAlign: 'center' }]}>Quando você pretende parar de fumar?</Text>
                <TouchableOpacity
                    style={styles.btnGreenLight}
                    onPress={handleDateNow}
                >
                    <Text style={styles.textSubmitWhite}>Agora!</Text>
                </TouchableOpacity>

                <View>
                    {show &&
                        <DateTimePicker
                            testID='dateTimePicker'
                            value={date}
                            mode={mode}
                            is24Hour={true}
                            display='default'
                            locale="pt-BR"
                            onChange={onDateChange}
                        />}
                    <TouchableOpacity
                        style={styles.btnBorder}
                        //onPress={() => setShowModal(true)}
                        onPress={() => setShow('date')}
                    >
                        <Text style={[styles.regularText, { fontSize: 20 }]}>Selecione a Data</Text>
                    </TouchableOpacity>
                    <Text style={[styles.heading, { paddingTop: 18 }]}>{data}</Text>
                </View>
                {data ? <TouchableOpacity
                    style={[styles.btnGreenLight, { marginTop: 20 }]}
                    onPress={() => navigation.navigate('QuantosScreen')}
                >
                    <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Continuar</Text>
                </TouchableOpacity> :
                    <TouchableOpacity
                        style={[styles.btnDisabled, { marginTop: 20 }]}
                    >
                        <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Continuar</Text>
                    </TouchableOpacity>}
            </View>
        </SafeAreaView>
    );
}
export default StartScreen

