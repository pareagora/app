import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { RadioButton, Button, TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mask, unMask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'
import ModalComponent from '../src/components/ModalComponent'

const QuestoesScreen = ({ route, navigation }) => {

    const { referencia } = route.params

    const { user, signOut, storeObject, getObject, retornaQuiz } = useContext(AuthContext)

    const [overlayVisible, setOverlayVisible] = useState(false)
    const [value, setValue] = useState('aberto');
    const [lista, setLista] = useState([])
    const [modalVisible, setModalVisible] = useState(false)
    const [titleModal, setTitleModal] = useState('')
    const [contentModal, setContentModal] = useState('')
    const [avaliacao, setAvaliacao] = useState('');

    const [respostas, setRespostas] = useState(Array(6).fill(null)); // Inicializa um array para as respostas

    const perguntas = [
        {
            pergunta: "1. Em quanto tempo depois de acordar você fuma o primeiro cigarro?",
            opcoes: [
                { label: "Dentro de 5 minutos", valor: 3 },
                { label: "6-30 minutos", valor: 2 },
                { label: "31-60 minutos", valor: 1 },
                { label: "Depois de 60 minutos", valor: 0 },
            ],
        },
        {
            pergunta: "2. Você acha difícil ficar sem fumar em lugares onde é proibido?",
            opcoes: [
                { label: "Sim", valor: 1 },
                { label: "Não", valor: 0 },
            ],
        },
        {
            pergunta: "3. Qual o cigarro do dia que traz mais satisfação?",
            opcoes: [
                { label: "O primeiro da manhã", valor: 1 },
                { label: "Outros", valor: 0 },
            ],
        },
        {
            pergunta: "4. Quantos cigarros você fuma por dia?",
            opcoes: [
                { label: "Menos de 10", valor: 0 },
                { label: "De 11 a 20", valor: 1 },
                { label: "De 21 a 30", valor: 2 },
                { label: "Mais de 31", valor: 3 },
            ],
        },
        {
            pergunta: "5. Você fuma mais frequentemente pela manhã?",
            opcoes: [
                { label: "Sim", valor: 1 },
                { label: "Não", valor: 0 },
            ],
        },
        {
            pergunta: "6. Você fuma mesmo doente quando precisa ficar na cama a maior parte do tempo?",
            opcoes: [
                { label: "Sim", valor: 1 },
                { label: "Não", valor: 0 },
            ],
        },
    ];

    const handleRadioChange = (index, value) => {
        const newRespostas = [...respostas];
        newRespostas[index] = value; // Atualiza a resposta para a pergunta correspondente
        setRespostas(newRespostas);
    };


    useEffect(() => {
        const loadData = async () => {
            try {
                const usuario = await getObject('@usuario');
                if (usuario) {
                    const quizData = await retornaQuiz();
                    console.log('quizData', quizData)
                    if (quizData) {
                        //setRespostas(quizData.respostas);
                        //setAvaliacao(quizData.avaliacao);
                    }
                } else {
                    const storedQuiz = await getObject('@quiz');
                    console.log('storedQuiz', storedQuiz)
                    if (storedQuiz) {
                        setRespostas(storedQuiz.respostas);
                        setAvaliacao(storedQuiz.avaliacao);
                    }
                }
            } catch (error) {
                console.error('Erro ao carregar dados:', error);
            }
        };
        loadData();
    }, [retornaQuiz]);

    const handleBack = async () => {
        navigation.navigate(referencia)
    }

    const closeModal = () => {
        setModalVisible(false);
    };

    const avaliarTotal = (total) => {
        if (total >= 0 && total <= 2) return 'Muito Baixa';
        if (total >= 3 && total <= 4) return 'Baixa';
        if (total === 5) return 'Média';
        if (total >= 6 && total <= 7) return 'Elevada';
        if (total >= 8 && total <= 10) return 'Muito Elevada';
        return 'Avaliação Inválida';
    };

    const handleSubmit = async () => {
        if (respostas.includes(null)) {
            setTitleModal('Atenção:')
            setContentModal('Por favor, responda todas as perguntas antes de enviar.')
            setModalVisible(true)
            return;
        }
        const totalRespostas = respostas.reduce((acc, curr) => {
            return acc + (curr !== null ? parseInt(curr) : 0);
        }, 0);

        const resultadoAvaliacao = avaliarTotal(totalRespostas);
        setAvaliacao(resultadoAvaliacao);

        try {
            const dataToStore = {
                respostas,
                totalRespostas,
                avaliacao: resultadoAvaliacao,
            };
            await storeObject('@quiz', dataToStore);
            navigation.navigate(referencia)
        } catch (error) {
            console.error('Erro ao salvar dados:', error);
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}
            <ModalComponent visible={modalVisible} closeModal={closeModal} title={titleModal} content={contentModal} />

            <TouchableOpacity
                style={[styles.btnBack, { position: 'absolute', left: '5%', top: 60 }]}
                onPress={() => handleBack()}
            >
                <Ionicons name="arrow-back-sharp" size={25} color="#407590" />
            </TouchableOpacity>
            <ScrollView >
                <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '18%',
                }}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{
                            width: '70%',
                            height: '70%',
                            resizeMode: 'contain',
                            aspectRatio: 1,
                        }}
                        source={require('../src/assets/questoes.png')}
                    />
                </View>
                <Animatable.View style={{ flex: 1, width: '100%', paddingHorizontal: '5%' }}>
                    <Text style={[styles.label, { textAlign: 'center', marginBottom: 10 }]}>Vamos saber o quanto você está dependente de cigarro?</Text>
                    {perguntas.map((item, index) => (

                        <View key={index} style={styles.perguntaContainer}>

                            <Text style={styles.pergunta}>{item.pergunta}</Text>
                            <RadioButton.Group
                                onValueChange={(value) => handleRadioChange(index, value)}
                                value={respostas[index] ? respostas[index].toString() : null} // Certifique-se de que o valor está no formato correto
                            >
                                {item.opcoes.map((opcao, opcaoIndex) => (
                                    <View key={opcaoIndex} style={styles.radioContainer}>
                                        <RadioButton
                                            value={opcao.valor.toString()}
                                            color="#52D094"
                                            status={respostas[index] === opcao.valor.toString() ? 'checked' : 'unchecked'}
                                        />
                                        <Text style={styles.radioLabel}>{opcao.label}</Text>
                                    </View>
                                ))}
                            </RadioButton.Group>
                        </View>
                    ))}
                    <TouchableOpacity
                        style={styles.btnGreenLight}
                        onPress={handleSubmit}>
                        <Text style={styles.textoBtn}>Calcular</Text>
                    </TouchableOpacity>
                </Animatable.View>
            </ScrollView>

        </SafeAreaView>
    )
}
export default QuestoesScreen