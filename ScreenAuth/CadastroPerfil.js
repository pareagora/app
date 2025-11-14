import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import ModalComponent from '../src/components/ModalComponent'
import { SafeAreaView } from 'react-native-safe-area-context';
import { mask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'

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
        return mask(numbers, '(99) 9999-9999');
    } else if (numbers.length === 11) {
        return mask(numbers, '(99) 99999-9999');
    }
    return phone; // Retorna o valor original se não tiver 10 ou 11 dígitos
};

const CadastroPerfil = ({ navigation, route }) => {

    const { signOn, signOut, checkLogin, getObject, updateCadastro, storeObject, user, token } = useContext(AuthContext)

    const [login, setLogin] = useState('')
    const [senha, setSenha] = useState('')
    const [msgError, setMsgError] = useState('')
    const [msgErrorPhone, setMsgErrorPhone] = useState('')
    const [loading, setLoading] = useState(true)
    const [visible, setVisible] = useState(false)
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
        valor: '',
        posicao:''
    });

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            setLoading(false)
            const usr = await getObject('@usuario')
            const valores = {
                id: usr.id,
                //cpf: usr.cpf,
                senha: usr.senha,
                email: usr.login,
                celular: usr.celular,
                nome: usr.nome,
                data_parar: usr.dados_parar.data_parar,
                quantos_dia: usr.dados_parar.quantos_dia,
                quantos_maco: usr.dados_parar.quantos_maco,
                valor: usr.dados_parar.valor,
                posicao:usr.posicao
            }
            setDados(valores)

            const maskedFone = formatPhone(usr.celular);
            setMaskedValue(maskedFone)

            setDate(new Date(usr.dados_parar.data_parar))
            setQtdDia(usr.dados_parar.quantos_dia)
            setQtdMaco(usr.dados_parar.quantos_maco)
            setQtdMaco(usr.dados_parar.quantos_maco)

            const formatted = currency.mask({ locale: 'pt-BR', currency: 'BRL', value: usr.dados_parar.valor })
            setValue(formatted)
            setLoading(false)
        })
        return unsubscribe
    }, [navigation])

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
        setDados({ ...dados, celular: rawValue })
    }

    const onChangeDate = (event, selectedDate) => {
        if (event.type === 'set' && selectedDate) {
            const currentDate = new Date(selectedDate); // Garante que seja um objeto Date
            setShow(false);
            setDate(currentDate);
            setDados({ ...dados, data_parar: moment(currentDate).format('YYYY-MM-DD HH:mm:ss')});
        } else {
            setShow(false);
        }
    };

    const handleChange = (text) => {
        const unformatado = currency.unmask({ locale: 'pt-BR', currency: 'BRL', value: text })
        const formatted = currency.mask({ locale: 'pt-BR', currency: 'BRL', value: unformatado })

        setValue(formatted);
        setDados({ ...dados, valor: unformatado })
    };

    const updateFields = async (indice, valor) => {
        if (indice === 'nome') {
            setDados({ ...dados, nome: valor })
        } else if (indice === 'email') {
            setDados({ ...dados, email: valor })
        } else if (indice === 'senha') {
            setDados({ ...dados, senha: valor })
        } else if (indice === 'confSenha') {
            setDados({ ...dados, confSenha: valor })
        } else if (indice === 'quantos_dia') {
            setQtdDia(valor)
            setDados({ ...dados, quantos_dia: valor })
        } else if (indice === 'quantos_maco') {
            setDados({ ...dados, quantos_maco: valor })
            setQtdMaco(valor)
        }
    }

    const validaEmail = (text) => {
        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
        if (reg.test(text) === false) {
            setDados({ ...dados, email: text });
            return false
        }
        else {
            setDados({ ...dados, email: text });
            return true
        }
    }

    const onChangeCpf = (val) => {
        const originalCpf = unMask(val.trim())
        const maskedCpf = mask(originalCpf, ['999.999.999-99', '99.999.999/9999-99'])
        setFormatedCpf(maskedCpf)
        setDados({ ...dados, cpf: originalCpf });
    }

    const showDatepicker = () => {
        setShow(true);
    };

    const handleBack = async () => {
        navigation.navigate('MyAccount')
    }

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const isValidPhoneNumber = (phone) => {
        const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/; // Formato: (99) 99999-9999
        return phoneRegex.test(phone);
    };

    const handleEdit = async () => {
        setMsgError('')
        setLoading(true)
        setVisible(true)

        const isPhoneNumber = isValidPhoneNumber(dados?.celular);
        const isEmail = isValidEmail(dados?.email);
        if (!isEmail) {
            setLoading(false)
            setTitleModal('Dados do login:')
            setContentModal('Digite um número de celular ou um email válido.')
            setModalVisible(true)
            return;
        }
        let msg = ''

        const verCpf = true// validate(formatedCpf)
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
        dados?.celular === '' ? msg += '\nDefina o seu celular' : ''

        if (msg == '' && verNome > 3 && emailControl) {

            const response = await updateCadastro(dados)
            setLoading(false)

            if (response.status === 200) {
                navigation.navigate('MyAccount')
                return
            }

            if (response.status === 202) {
                console.log('response 202', response.mensagem)
                return
            } else if (response.status === 203) {
                console.log('response 203', response.mensagem)
                return
            } else if (response.status === 201) {
                alert('O cpf já está cadastrado')
                return
            }
        } else {
            setLoading(false)
            setTitleModal('Atenção:')
            setContentModal(msg)
            setModalVisible(true)
        }
        setLoading(false)
        setVisible(false)
        return true
    }

    return (
        <SafeAreaView style={[styles.containerSign, { backgroundColor: '#FFF' }]}>
            <OverlayComponent visible={loading} />
            <StatusBar style="auto" />
            <TouchableOpacity
                style={[styles.btnBack,{ marginTop: 20 }]}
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
                    <Text style={[styles.label, { color: '#023341', paddingTop: 60, textAlign: 'center' }]}>Altere os seus dados</Text>

                    <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'space-between', backgroundColor: '#FFF' }}>
                        <TextInput
                            label="Nome Completo"
                            mode="outlined"
                            style={styles.inputLogin}
                            outlineColor="#3E646E"
                            activeOutlineColor="#023341"
                            textColor="#3E646E"
                            onChangeText={(text) => { updateFields('nome', text) }}
                            value={dados?.nome}
                            keyboardType="default"
                        />
                        <TextInput
                            label="E-mail"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 10 }]}
                            outlineColor="#3E646E"
                            activeOutlineColor="#023341"
                            textColor="#3E646E"
                            backgroundColor="#E7E7E7"
                            value={dados?.email}
                            keyboardType="email-address"
                            editable={false}
                        />
                        {/*<TextInput
                            label="Informe seu CPF"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 10 }]}
                            outlineColor="#52D094"
                            activeOutlineColor="#52D094"
                            textColor="#52D094"
                            onChangeText={(text) => { onChangeCpf(text) }}
                            value={formatedCpf}
                            editable={false}
                            keyboardType="number-pad"
                        />*/}
                        <TextInput
                            label="Celular"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 10, marginBottom: 10 }]}
                            outlineColor="#3E646E"
                            activeOutlineColor="#3E646E"
                            textColor="#3E646E"
                            onChangeText={(text) => onChangePhone(text)}
                            value={maskedValue}
                            keyboardType="number-pad"
                        />
                        {msgErrorPhone && <Text style={[styles.regularText, { color: '#F00', marginTop: 10 }]}>{msgErrorPhone}</Text>}

                        <Text style={[styles.label, { marginTop: 10 }]}>Dados</Text>
                        <Text style={styles.regularText}>Quando pretende parar de fumar?</Text>
                        <TouchableOpacity onPress={() => showDatepicker(true)}>
                            <TextInput
                                label="Data"
                                value={moment(date).format('DD/MM/YYYY')}
                                style={[styles.inputLogin, { marginTop: 0 }]}
                                mode="outlined"
                                outlineColor="#3E646E"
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
                            style={[styles.inputLogin, { marginTop: 0 }]}
                            outlineColor="#3E646E"
                            activeOutlineColor="#3E646E"
                            textColor="#3E646E"
                            onChangeText={(text) => { updateFields('quantos_dia', text) }}
                            value={qtdDia}
                            keyboardType="number-pad"
                        />
                        <Text style={[styles.regularText, { marginTop: 10 }]}>Quantos cigarros tem em um maço?</Text>
                        <TextInput
                            label="Quantidade por maço"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 0 }]}
                            outlineColor="#3E646E"
                            activeOutlineColor="#3E646E"
                            textColor="#3E646E"
                            onChangeText={(text) => { updateFields('quantos_maco', text) }}
                            value={qtdMaco}
                            keyboardType="number-pad"
                        />
                        <Text style={[styles.regularText, { marginTop: 10 }]}>Quanto custa cada maço?</Text>
                        <TextInput
                            label="Valor do maço"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 0 }]}
                            outlineColor="#3E646E"
                            activeOutlineColor="#3E646E"
                            textColor="#3E646E"
                            onChangeText={handleChange}
                            value={value}
                            keyboardType="numeric"
                        />

                        {/*<TextInput
                            label="Informe sua senha"
                            mode="outlined"
                            style={[styles.inputLogin, { marginTop: 10 }]}
                            outlineColor="#3E646E"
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
                            style={[styles.inputLogin, { marginTop: 10 }]}
                            outlineColor="#3E646E"
                            value={dados?.confSenha}
                            secureTextEntry={isSecureConf}
                            maxLength={4}
                            onChangeText={(val) => updateFields('confSenha', val)}
                            right={<TextInput.Icon icon="eye" style={{ paddingTop: 10 }} size={25} onPress={() => setIsSecureConf(!isSecureConf)} />}
                            keyboardType="number-pad"
                        />*/}
                        {msgError && <Text style={[styles.regularText, { color: '#F00', marginTop: 10 }]}>{msgError}</Text>}
                        <TouchableOpacity
                            style={[styles.btnGreenLight, { marginTop: 16 }]}
                            onPress={handleEdit}
                        >
                            <Text style={styles.textSubmitWhite}>Atualizar Cadastro</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </ScrollView>
            </Animatable.View>
        </SafeAreaView>
    );
}
export default CadastroPerfil

