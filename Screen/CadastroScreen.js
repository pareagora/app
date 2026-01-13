import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment'
import ModalComponent from '../src/components/ModalComponent'

// Função para remover caracteres não numéricos
const removeNonNumeric = (value) => {
    if (!value) return '';
    return value.toString().replace(/\D/g, '');
};

// Função para formatar celular
const formatPhone = (phone) => {
    if (!phone) return '';
    const numbers = removeNonNumeric(phone);
    if (numbers.length === 10) {
        // Formato: (99) 9999-9999
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else if (numbers.length === 11) {
        // Formato: (99) 99999-9999
        return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    }
    return phone; // Retorna o valor original se não tiver 10 ou 11 dígitos
};

const CadastroScreen = ({ navigation, route }) => {

    const { signOn, signOut, checkLogin, getObject, storeObject, user, token } = useContext(AuthContext)

    const [login, setLogin] = useState('')
    const [senha, setSenha] = useState('')
    const [msgError, setMsgError] = useState('')
    const [msgErrorPhone, setMsgErrorPhone] = useState('')
    const [loading, setLoading] = useState(true)
    //const [visible, setVisible] = useState(false)
    const [formatedCpf, setFormatedCpf] = useState('')
    const [maskedValue, setMaskedValue] = useState('')
    const [isSecure, setIsSecure] = useState(true)
    const [isSecureConf, setIsSecureConf] = useState(true)
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [value, setValue] = useState('R$ 0,00')
    const [qtdDia, setQtdDia] = useState('')
    const [qtdMaco, setQtdMaco] = useState('')
    const [modalVisible, setModalVisible] = useState(false)
    const [titleModal, setTitleModal] = useState('')
    const [contentModal, setContentModal] = useState('')

    const [dados, setDados] = useState({
        nome: '',
        email: '',
        cpf: route.params?.cpf || '',
        senha: '',
        quantos_dia: '',
        data_parar: moment().subtract(3, 'hours').format('YYYY-MM-DD HH:mm:ss'),
        quantos_maco: '',
        valor: ''
    });

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            setLoading(true)
            //NetInfo.fetch().then(state => {
            //  return state.isConnected ? setRede(true) : setRede(false)
            //});
            const quandoParar = await getObject('@dataParar')
            if (quandoParar) {
                setDate(quandoParar)
                setDados(prevDados => ({ ...prevDados, data_parar: quandoParar }))
            }
            const qtosPorDia = await getObject('@QtdDia')
            if (qtosPorDia) {
                setQtdDia(qtosPorDia)
                setDados(prevDados => ({ ...prevDados, quantos_dia: qtosPorDia }));
            }
            const qtosPorMaco = await getObject('@QtdMaco')
            if (qtosPorMaco) {
                setDados(prevDados => ({ ...prevDados, quantos_maco: qtosPorMaco }));
                setQtdMaco(qtosPorMaco)
            }
            const valor = await getObject('@CustoMaco')
            if (valor) {
                const unFormattedValue = valor
                    .toString()
                    .replace(/\./g, '') // Remove os pontos
                    .replace(/,/g, '.'); // Substitui a vírgula por ponto
                const numericValue = parseFloat(unFormattedValue);
                const formatted = currency.mask({ locale: 'pt-BR', currency: 'BRL', value: numericValue });
                setValue(formatted)
                setDados(prevDados => ({ ...prevDados, valor: formatted }));
            }
            setLoading(false)
        })
        return unsubscribe
    }, [navigation])

    const closeModal = () => {
        setModalVisible(false);
    };

    const onChangePhone = (value) => {
        setMsgErrorPhone(null)
        const rawValue = removeNonNumeric(value)
        const isNumeric = /^\d+$/.test(rawValue)
        if (!isNumeric) {
            setMsgErrorPhone('Digite apenas números')
            return
        }
        const formattedPhone = formatPhone(value)
        setMaskedValue(formattedPhone)
        setDados(prevDados => ({ ...prevDados, celular: rawValue }))
    };

    const onChangeDate = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(false);
        setDate(currentDate);
        setDados(prevDados => ({ ...prevDados, data_parar: moment(currentDate).format('YYYY-MM-DD') }));
    };

    const handleChange = (text) => {
        const unformatado = currency.unmask({ locale: 'pt-BR', currency: 'BRL', value: text });
        const formatted = currency.mask({ locale: 'pt-BR', currency: 'BRL', value: unformatado });

        setValue(formatted);
        setDados(prevDados => ({ ...prevDados, valor: unformatado }))
    };

    const updateFields = async (indice, valor) => {
        if (indice === 'nome') {
            setDados(prevDados => ({ ...prevDados, nome: valor }))
        } else if (indice === 'email') {
            setDados(prevDados => ({ ...prevDados, email: valor, login: valor }))
        } else if (indice === 'senha') {
            setDados(prevDados => ({ ...prevDados, senha: valor }))
        } else if (indice === 'confSenha') {
            setDados(prevDados => ({ ...prevDados, confSenha: valor }))
        } else if (indice === 'quantos_dia') {
            setQtdDia(valor)
            setDados(prevDados => ({ ...prevDados, quantos_dia: valor }))
        } else if (indice === 'quantos_maco') {
            setDados(prevDados => ({ ...prevDados, quantos_maco: valor }))
            setQtdMaco(valor)
        }
    };

    const validaEmail = (text) => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
        if (reg.test(text) === false) {
            setDados(prevDados => ({ ...prevDados, email: text }));
            return false
        }
        else {
            setDados(prevDados => ({ ...prevDados, email: text }));
            return true
        }
    };

    const onChangeCpf = (val) => {
        const originalCpf = removeNonNumeric(val.trim())
        const maskedCpf = mask(originalCpf, ['999.999.999-99', '99.999.999/9999-99'])
        setFormatedCpf(maskedCpf)
        setDados(prevDados => ({ ...prevDados, cpf: maskedCpf }));
    };

    const showDatepicker = () => {
        setShow(true);
    };

    const handleBack = async () => {
        await signOut()
        navigation.navigate('LogarScreen')
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const isValidPhoneNumber = (phone) => {
        const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/; // Formato: (99) 99999-9999
        return phoneRegex.test(phone);
    };

    const handleSignOn = async () => {
        setMsgError('');
        setLoading(true);
        //setVisible(true)

        const isPhoneNumber = isValidPhoneNumber(login);
        const isEmail = isValidEmail(dados?.email);

        if (!isEmail) {
            setLoading(false)
            setTitleModal('Dados do login:')
            setContentModal('Digite um e-mail válido.')
            setModalVisible(true)
            return;
        }

        let msg = ''

        const verCpf = true // validate(formatedCpf)
        const verNome = dados?.nome?.length
        const passwd = dados?.senha?.length
        const confPasswd = dados?.confSenha?.length

        verNome < 4 ? msg += 'O nome é obrigatório' : ''
        passwd < 4 ? msg += '\nA senha deve ter 4 números' : ''
        confPasswd < 4 ? msg += '\nA confirmação de senha deve ter 4 números' : ''

        let emailControl = validaEmail(dados?.email)
        emailControl !== true ? msg += '\nO e-mail é obrigatório' : ''
        //verCpf !== true ? msg += '\nVerifique o número do CPF' : ''
        if (dados?.confSenha === '' || dados?.confSenha !== dados?.senha) {
            msg += '\nA confirmação de senha é diferente da Senha'
        }
        dados.data_parar === '' || dados.data_parar === null ? msg += '\nSelecione uma data' : ''
        dados.quantos_dia === '' || dados.quantos_dia === 0 ? msg += '\nSelecione a quantidade de cigarros que fuma' : ''
        dados.quantos_maco === '' || dados.quantos_maco === 0 ? msg += '\nSelecione a quantidade de cigarros do maço' : ''

        if (msg == '' && verNome > 3 && verCpf && emailControl) {

            const response = await signOn(dados)
            setLoading(false)
            if (response.status === 202) {
                setTitleModal('Atenção:')
                setContentModal(response.mensagem)
                setModalVisible(true)
            } else if (response.status === 203) {
                setTitleModal('Atenção:')
                setContentModal(response.mensagem)
                setModalVisible(true)
            } else if (response.status === 201) {
                setTitleModal('Atenção:')
                setContentModal('O e-mail já está sendo usado como login')
                setModalVisible(true)
            }
        } else {
            setLoading(false)
            setTitleModal('Atenção:')
            setContentModal(msg)
            setModalVisible(true)
        }
        setLoading(false)
        return true;
    }

    const handleLogin = (text) => {
        const formattedInput = formatarEntrada(text);
        setLogin(formattedInput);
    };

    const formatarEntrada = (input) => {
        if (!input) return '';
        const apenasNumeros = input.replace(/\D/g, '');
        if (apenasNumeros.length === 11) {
            return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7)}`;
        }
        if (apenasNumeros.length === 10) {
            return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 6)}-${apenasNumeros.slice(6)}`;
        }
        return input;
    };

    return (
        <SafeAreaView style={[styles.containerSign, { backgroundColor: '#FFF' }]}>
            <OverlayComponent visible={loading} />
            <StatusBar style="auto" />
            <ModalComponent visible={modalVisible} closeModal={closeModal} title={titleModal} content={contentModal} />

            <TouchableOpacity
                style={styles.btnBack}
                onPress={() => handleBack()}
            >
                <Ionicons name="arrow-back-sharp" size={25} color="#407590" />
            </TouchableOpacity>
            <Animatable.View
                style={styles.lineHead}
                delay={300}
                animation="flipInY">
                <Image
                    style={{ width: '30%', resizeMode: 'contain', marginTop: 80 }}
                    source={require('../src/assets/logo.png')}
                />
                <View style={{ width: '5%' }} />
            </Animatable.View>

            <Animatable.View
                animation="flipInY"
                delay={400}
                style={styles.containerForm}>
                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingVertical: 20 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={[styles.label, { color: '#023341', paddingTop: 60, textAlign: 'center' }]}>Cadastre-se</Text>

                    <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'space-between', backgroundColor: '#FFF' }}>
                        <TextInput
                            label="Nome Completo"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={(text) => { updateFields('nome', text) }}
                            value={dados?.nome}
                            keyboardType="default"
                        />
                        <TextInput
                            label="E-mail - usado como Login"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={(text) => { updateFields('email', text) }}
                            value={dados?.email}
                            keyboardType="email-address"
                        />
                        <TextInput
                            label="Celular (opcional)"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={(text) => onChangePhone(text)}
                            value={maskedValue}
                            keyboardType="number-pad"
                        />
                        {msgErrorPhone && <Text style={[styles.regularText, { color: '#F00', marginTop: 10 }]}>{msgErrorPhone}</Text>}

                        <Text style={[styles.label, { marginTop: 10 }]}>Dados</Text>
                        <Text style={styles.regularText}>Quando pretende parar de fumar?</Text>
                        <TouchableOpacity onPress={() => showDatepicker()}>
                            <TextInput
                                label="Data"
                                value={moment(date).format('DD/MM/YYYY')}
                                style={[styles.inputLogin, { marginBottom: 10 }]}
                                mode="outlined"
                                underlineColor="#023341"
                                activeUnderlineColor="#023341"
                                textColor="#023341"
                                backgroundColor="transparent"
                                editable={false}
                            />
                        </TouchableOpacity>
                        {show && (
                            <DateTimePicker
                                value={date}
                                mode="date"
                                display="default"
                                onChange={onChangeDate}
                            />
                        )}
                        <Text style={[styles.regularText, { marginTop: 10 }]}>Quantos cigarros fuma por dia?</Text>
                        <TextInput
                            label="Quantidade por dia"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={(text) => { updateFields('quantos_dia', text) }}
                            value={qtdDia}
                            keyboardType="number-pad"
                        />
                        <Text style={[styles.regularText, { marginTop: 10 }]}>Quantos cigarros tem em um maço?</Text>
                        <TextInput
                            label="Quantidade por maço"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={(text) => { updateFields('quantos_maco', text) }}
                            value={qtdMaco}
                            keyboardType="number-pad"
                        />
                        <Text style={[styles.regularText, { marginTop: 10 }]}>Quanto custa cada maço?</Text>
                        <TextInput
                            label="Valor do maço"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            textColor="#023341"
                            backgroundColor="transparent"
                            onChangeText={handleChange}
                            value={value}
                            keyboardType="numeric"
                        />

                        <TextInput
                            label="Informe sua senha"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            backgroundColor="transparent"
                            textColor="#023341"
                            value={dados?.senha}
                            secureTextEntry={isSecure}
                            maxLength={4}
                            onChangeText={(val) => updateFields('senha', val)}
                            right={<TextInput.Icon icon="eye" style={{ paddingTop: 10 }} size={25} onPress={() => setIsSecure(!isSecure)} />}
                            keyboardType="number-pad"
                        />
                        <TextInput
                            label="Confirme a sua senha"
                            mode="outlined"
                            style={[styles.inputLogin, { marginBottom: 10 }]}
                            underlineColor="#023341"
                            activeUnderlineColor="#023341"
                            backgroundColor="transparent"
                            textColor="#023341"
                            value={dados?.confSenha}
                            secureTextEntry={isSecureConf}
                            maxLength={4}
                            onChangeText={(val) => updateFields('confSenha', val)}
                            right={<TextInput.Icon icon="eye" style={{ paddingTop: 10 }} size={25} onPress={() => setIsSecureConf(!isSecureConf)} />}
                            keyboardType="number-pad"
                        />
                        {msgError && <Text style={[styles.regularText, { color: '#F00', marginTop: 10 }]}>{msgError}</Text>}
                        <TouchableOpacity
                            style={[styles.btnGreenLight, { marginTop: 16 }]}
                            onPress={handleSignOn}
                        >
                            <Text style={styles.textSubmitWhite}>Finalizar Cadastro</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </ScrollView>
            </Animatable.View>
        </SafeAreaView>
    );
}
export default CadastroScreen

