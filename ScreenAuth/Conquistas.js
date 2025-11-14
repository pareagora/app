import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { mask, unMask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'
import TabBottom from '../src/components/TabBottom';

const Conquistas = ({ navigation }) => {
    const { signOut, user, getObject } = useContext(AuthContext)
    const insets = useSafeAreaInsets()

    const [overlayVisible, setOverlayVisible] = useState(false)
    const [prazo, setPrazo] = useState(null)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            const usr = await getObject('@usuario')
            const dados = usr.dados_parar

            const dataParar = moment(dados.data_parar);
            const horaMais = moment();
            const dataAtual = horaMais.subtract(3, 'hours')

            const diff = moment.duration(dataParar.diff(dataAtual));
            const totalSegundos = diff.asSeconds();
            const dias = Math.floor(Math.abs(totalSegundos) / 86400);
            const horas = Math.floor((Math.abs(totalSegundos) % 86400) / 3600)
            const minutos = Math.floor((Math.abs(totalSegundos) % 3600) / 60)

            let tempoString = '';
            let tempoShort = '';
            let qtdMeses = 0
            let qtdDias = 0
            let qtdHoras = 0
            let qtdMinutos = 0

            if (dias > 0) {
                const meses = Math.floor(dias / 30);
                const diasRestantes = Math.floor(dias % 30);
                qtdMeses = meses
                if (meses > 0) {
                    tempoString += `${meses} ${meses > 1 ? 'meses' : 'mês'}`;
                    tempoShort += `${meses}m`;
                }
                if (diasRestantes > 0) {
                    if (tempoString) tempoString += ', ';
                    if (tempoShort) tempoShort += ', ';
                    tempoString += `${diasRestantes} ${diasRestantes > 1 ? 'dias' : 'dia'}`;
                    tempoShort += `${diasRestantes}d`;
                    qtdDias = diasRestantes
                }
            }

            if (horas > 0) {
                if (tempoString) tempoString += ', ';
                if (tempoShort) tempoShort += ', ';
                tempoString += `${horas} ${horas > 1 ? 'horas' : 'hora'}`;
                tempoShort += `${horas}h`;
                qtdHoras = horas
            }

            if (tempoString) tempoString += ' e ';
            if (tempoShort) tempoShort += ' e ';
            tempoString += `${minutos} ${minutos > 1 ? 'minutos' : 'minuto'}`;
            tempoShort += `${minutos}min`;
            qtdMinutos = minutos

            if (dataParar.isBefore(dataAtual)) {
                setPrazo(tempoString)
                //setIntervalo('Você já está cuidando da sua saúde há ' + tempoShort)
            } else if (dataParar.isAfter(dataAtual)) {
                //setIntervalo('Faltam ' + tempoShort + ' para começar a cuidar da sua saúde')
            }

            /*
            const qtsDiaStr = dados.quantos_dia
            const qtdMacoStr = dados.quantos_maco
            const custoMacoStr = dados.valor

            const qtsDia = parseFloat(qtsDiaStr);
            const qtdMaco = parseFloat(qtdMacoStr);
            const custoMaco = parseFloat(custoMacoStr);

            const isQtsDiaValid = !isNaN(qtsDia);
            const isQtdMacoValid = !isNaN(qtdMaco);
            const isCustoMacoValid = !isNaN(custoMaco);

            if (!isQtsDiaValid || !isQtdMacoValid || !isCustoMacoValid) {
                console.error('Um ou mais valores não são números válidos.');
                setLoading(false)
                return
            }

            const totalHoras = (dias * 24) + horas + (minutos / 60);
            const cigarrosPorHora = qtsDia / 24;
            const totalCigarros = cigarrosPorHora * totalHoras;
            const quantidadeMacos = totalCigarros / qtdMaco;
            const custoTotalCalculado = quantidadeMacos * custoMaco;

            const custoTotalFormatado = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
            }).format(custoTotalCalculado);
            setEconomia(custoTotalFormatado)
            setEvitado(Math.floor(totalCigarros))
            setVida(parseInt(totalCigarros * 0.01))
            setSegundos(totalSegundos)
            */
            setOverlayVisible(false)
        })
        return unsubscribe
    }, [navigation])


    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}

            <ScrollView style={styles.scrollView}>
                <View style={styles.wrapperTopImage}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/conquistas.png')}
                    />
                </View>

                <View style={styles.wrapperMessages}>
                    <Text style={[styles.label, {fontSize: 20, textAlign: 'center', marginVertical: 20 }]}>Estas são as suas conquistas:</Text>

                    <View style={{ width: '100%', height: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={styles.label}>Novembro <Ionicons name={'trophy'} size={35} style={{ color: '#FA0' }} /></Text>
                    </View>
                    <Text style={[styles.label, { textAlign: 'center' }]}>Conquistou{' '}
                    <Text style={[styles.label, { fontWeight: 'bold' }]}>{prazo}</Text> dias sem fumar!</Text>
                </View>

            </ScrollView>

            <TabBottom navigation={navigation} screen={'Conquistas'} />

        </SafeAreaView>
    )
}
export default Conquistas