import React, { useState, useEffect, useContext, useRef } from 'react'
import { AppState, Text, View, TouchableOpacity, Dimensions, ScrollView, ActivityIndicator, Modal, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Button } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context';
import CalendarPicker from 'react-native-calendar-picker'
import moment from 'moment'
import CountDown from 'react-native-countdown-component'
import OverlayComponent from '../src/components/OverlayComponent';
import ViewShot, { captureRef } from 'react-native-view-shot';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';


let { width, height } = Dimensions.get("window");


const ResultadoScreen = ({ navigation, route }) => {

    const { storeObject, getObject, getMessages } = useContext(AuthContext)

    const [loading, setLoading] = useState(true)
    const [data, setData] = useState(moment().format('LL'))
    const [customSelected, setCustomSelected] = useState([{ "date": "", "style": { "backgroundColor": "#66ff33" } }])
    const [reset, setReset] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [days, setDays] = useState(null)
    const [saving, setSaving] = useState(null)
    const [quantidade, setQuantidade] = useState(null)
    const [avaliacao, setAvaliacao] = useState(null)
    const [colorResposta, setColorResposta] = useState('#279260')

    const [intervalo, setIntervalo] = useState(null)
    const [prazo, setPrazo] = useState(null)
    const [economia, setEconomia] = useState(null)
    const [vida, setVida] = useState(null)
    const [evitado, setEvitado] = useState(null)
    const [segundos, setSegundos] = useState(0)
    const [message, setMessage] = useState(null)
    const [overlayVisible, setOverlayVisible] = useState(false)
    const [meses, setMeses] = useState(0);

    const viewShotRef = useRef();

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            const quiz = await getObject('@quiz')
            if (quiz) {
                quiz.totalRespostas == 5 ? (setColorResposta('#FA0')) : (quiz.totalRespostas > 5 ? setColorResposta('#F54') : '#279260')
                setAvaliacao(quiz)
            }

            const dataParar = await getObject('@dataParar');
            const dataRecebida = moment.utc(dataParar);
            const horaMais = moment();
            const dataAtual = horaMais.subtract(3, 'hours')

            const diff = moment.duration(dataRecebida.diff(dataAtual));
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

            const qtsDiaStr = await getObject('@QtdDia')
            const qtdMacoStr = await getObject('@QtdMaco')
            const custoMacoStr = await getObject('@CustoMaco')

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

            if (dataRecebida.isBefore(dataAtual)) {
                setPrazo(tempoString)
                setIntervalo('Você já está cuidando da sua saúde há ' + tempoShort)
            } else if (dataRecebida.isAfter(dataAtual)) {
                setIntervalo('Faltam ' + tempoShort + ' para começar a cuidar da sua saúde')
            }
            setSegundos(totalSegundos)
            setLoading(false)
            setOverlayVisible(false)
        })
        return unsubscribe
    }, [navigation])

    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            // Lógica para lidar com a mudança de estado do aplicativo
            console.log('Estado do App:', nextAppState);
        });
        return () => {
            subscription.remove(); // Remova o listener corretamente
        };
    }, []);


    const handleShare = async () => {
        try {
            captureRef(viewShotRef, {
                format: "jpg",
                quality: 0.8,
            }).then(
                (uri) => Sharing.shareAsync(`${uri}`, {}),
                (error) => console.error("Oops, snapshot failed", error)
            );
        } catch (error) {
            console.error('Erro ao compartilhar:', error);
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}
            <ScrollView style={styles.scrollView}>
                <ViewShot
                    style={{ width: '100%', backgroundColor: '#FFF' }}
                    ref={viewShotRef} options={{ format: 'png', quality: 0.9 }}>
                    <View style={styles.wrapperTopImage}>
                        <TouchableOpacity
                            style={styles.btnShare}
                            onPress={handleShare}>
                            <Ionicons name='share-social-sharp' size={30} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.btnBack, { left: 0 }]}
                            onPress={() => navigation.navigate('CustoMacoScreen')}
                        >
                            <Ionicons name='arrow-back-circle-outline' size={30} />
                        </TouchableOpacity>

                        <Animatable.Image
                            delay={300}
                            animation="flipInY"
                            style={{ zIndex: 1000, position: 'absolute', top: 100, left: 0, width: 60, height: 60, resizeMode: 'contain' }}
                            source={require('../src/assets/logo.png')}
                        />

                        <Animatable.Image
                            delay={300}
                            animation="flipInY"
                            style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                            source={require('../src/assets/clock.png')}
                        />
                    </View>
                    <View style={styles.wrapperCountDown}>
                        {segundos > 0 ? (
                            <CountDown
                                size={25}
                                until={segundos}
                                onFinish={() => console.log('Finished')}
                                digitStyle={{ backgroundColor: '#FFF', borderWidth: 2, borderColor: '#1CC625' }}
                                digitTxtStyle={{ color: '#52D094' }}
                                timeLabelStyle={{ color: '#333', fontWeight: 'bold' }}
                                separatorStyle={{ color: '#52D094' }}
                                timeToShow={['D', 'H', 'M', 'S']}
                                timeLabels={{ d: 'dia', h: 'horas', m: 'min', s: 'seg' }}
                                showSeparator
                            />
                        ) : (
                            <View style={styles.blocoPrazo}>
                                <Text style={{ color: '#333', fontSize: 16, fontWeight: 'bold' }}>Parabéns! Você está há</Text>
                                <Text style={{ color: '#52D094', fontSize: 20, fontWeight: 'bold' }}>{prazo}</Text>
                                <Text style={{ color: '#333', fontSize: 16, fontWeight: 'bold' }}>sem fumar!</Text>
                            </View>
                        )}
                    </View>
                    <View style={styles.wrapperMessages}>
                        <View style={styles.lineBloqueto}>
                            <View style={styles.bloqueto}>
                                <Ionicons name='heart-circle-sharp' size={30} />
                                <Text style={[styles.mediumText, { color: '#279260', paddingTop: 20, textAlign: 'center' }]}>{intervalo}</Text>
                            </View>
                            <View style={styles.bloqueto}>
                                <Ionicons name='cash-outline' size={30} />
                                <Text style={[styles.label, { color: '#279260', paddingTop: 10, textAlign: 'center' }]}>{economia}</Text>
                                <Text style={[styles.mediumText, { textAlign: 'center' }]}>{segundos > 0 ? 'Esse é o valor que você teria economizado se parasse hoje!' : 'Esse é o valor economizado!'}</Text>
                            </View>
                        </View>

                        <View style={styles.lineBloqueto}>
                            <View style={styles.bloqueto}>
                                <Ionicons name='sparkles-sharp' color="#FA0" size={30} />
                                <Text style={[styles.mediumText, { color: '#000', paddingTop: 10, textAlign: 'center' }]}>
                                    Quanto você é dependente? Vamos testar?
                                </Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('QuestoesScreen', { referencia: 'ResultadoScreen' })}
                                    style={{ paddingTop: 10 }}>
                                    <MaterialCommunityIcons name='chat-question' size={40} color="#F00" />
                                </TouchableOpacity>

                            </View>
                            <View style={styles.bloqueto}>
                                <Ionicons name='logo-no-smoking' size={30} />
                                <Text style={[styles.label, { fontSize: 15, color: '#279260', paddingTop: 10, textAlign: 'center' }]}>{evitado}</Text>
                                <Text style={[styles.mediumText, { textAlign: 'center' }]}>{segundos > 0 ? 'Essa é a quantidade de cigarros que você teria deixado de fumar' : 'Essa é a quantidade de cigarros não fumados!'}</Text>
                            </View>
                        </View>
                    </View>
                    {avaliacao && <View style={[styles.messageQuiz, { backgroundColor: colorResposta }]}>
                        <Text style={[styles.regularText, { color: '#FFF', fontSize: 16 }]}>Sua dependência é {avaliacao.avaliacao}!</Text>
                    </View>}

                    <TouchableOpacity
                        style={[styles.btnGreenLight, { marginTop: 20, marginBottom: 40 }]}
                        onPress={() => navigation.navigate('CadastroScreen')}
                    >
                        <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Quero ser VIP!</Text>
                    </TouchableOpacity>
                </ViewShot>
            </ScrollView>
        </SafeAreaView>
    );
}
export default ResultadoScreen

