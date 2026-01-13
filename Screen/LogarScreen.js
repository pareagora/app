import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, BackHandler, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { validate } from 'gerador-validador-cpf'
import { mask, unMask } from 'remask'
import { SafeAreaView } from 'react-native-safe-area-context';
import ModalComponent from '../src/components/ModalComponent'

const LogarScreen = ({ navigation, route }) => {

  const { signIn, checkLogin, getValue, storeObject, user, token } = useContext(AuthContext)

  const [login, setLogin] = useState(null)
  const [senha, setSenha] = useState(null)
  const [msgError, setMsgError] = useState('')
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(false)
  const [isSecure, setIsSecure] = useState(true)
  const [formatedCpf, setFormatedCpf] = useState('')
  const [modalVisible, setModalVisible] = useState(false)
  const [titleModal, setTitleModal] = useState('')
  const [contentModal, setContentModal] = useState('')

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      setLoading(false)
      //NetInfo.fetch().then(state => {
      //  return state.isConnected ? setRede(true) : setRede(false)
      //});
    })
    return unsubscribe
  }, [navigation])

  const formatarEntrada = (input) => {
    if (!input) return '';
    const lowerInput = input.toLowerCase();
    const apenasNumeros = lowerInput.replace(/\D/g, '');
    if (apenasNumeros.length === 11) {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2, 7)}-${apenasNumeros.slice(7)}`;
    }
    return lowerInput;
  };

  const backAction = () => {
    return true;
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => {
      backHandler.remove();
    };
  }, []);

  const handleChange = (text) => {
    const formattedInput = formatarEntrada(text);
    setLogin(formattedInput);
  };

  const textInputChange = (val) => {
    const originalCpf = unMask(val.trim())
    const maskedCpf = mask(originalCpf, ['999.999.999-99', '99.999.999/9999-99'])
    setFormatedCpf(maskedCpf)
  }

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const isValidPhoneNumber = (phone) => {
    const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/; // Formato: (99) 99999-9999
    return phoneRegex.test(phone);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const handleLogin = async () => {
    setVisible(true)
    setMsgError(null)
    let msg = ''

    if (!login || !senha || login == null || senha == null) {
      setVisible(false)
      setTitleModal('Atenção:')
      setContentModal('Preencha os dados de login e senha.')
      setModalVisible(true)
      return;
    }

    //const isPhoneNumber = isValidPhoneNumber(login);
    const isEmail = isValidEmail(login);
    if (!isEmail) {
      setVisible(false)
      setTitleModal('Atenção:')
      setContentModal('Digite um número de celular ou um email válido.')
      setModalVisible(true)
      return;
    }
    let retorno = await signIn(login, senha)

    setVisible(false)
    if (retorno?.status === 201) {
      setVisible(false)
      setTitleModal('Atenção:')
      setContentModal('Verfique os dados do login.')
      setModalVisible(true)
      setTimeout(() => {
        //navigation.navigate('CadastroInicialScreen', { cpf: cpf })
      }, 5000)
      return
    } else if (retorno?.status === 202) {
      setVisible(false)
      setVisible(false)
      setTitleModal('Atenção:')
      setContentModal('Verfique a senha informada.')
      setModalVisible(true)
      setTimeout(() => {
        //navigation.navigate('CadastroInicialScreen', { cpf: cpf })
      }, 5000)
      return
    }
  }

  const handleBack = async () => {
    navigation.navigate('WelcomeScreen')
  }

  return (
    <SafeAreaView style={{ flex: 1, width: '100%', backgroundColor: '#FFF' }}>
      <ModalComponent visible={modalVisible} closeModal={closeModal} title={titleModal} content={contentModal} />
      <KeyboardAvoidingView
        keyboardVerticalOffset={90}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, backgroundColor: '#FFF', paddingTop: 30 }}>
        <OverlayComponent visible={visible} />
        <TouchableOpacity
          style={[styles.btnBack, { top: 30 }]}
          onPress={() => handleBack()}
        >
          <Ionicons name="arrow-back-sharp" size={25} color="#407590" />
        </TouchableOpacity>
        <View style={[styles.wrapperLogo, { paddingTop: 0, maxHeight: 350 }]}>
          <Animatable.Image
            delay={300}
            animation="flipInY"
            style={styles.logo}
            source={require('../src/assets/logo.png')}
          />
        </View>

        <Animatable.View animation="fadeInUp" delay={300} style={styles.wrapperForm}>
          <ScrollView>
            <TextInput
              label='Login'
              value={login}
              onChangeText={handleChange}
              mode='outlined'
              style={styles.inputLogin}
              textColor="#2E2E2E"
              right={<TextInput.Icon icon="login" color='#52D094' />}
            />
            <TextInput
              label='Senha'
              value={senha}
              onChangeText={(text) => setSenha(text)}
              mode='outlined'
              style={[styles.inputLogin, { marginTop: 16 }]}
              textColor="#2E2E2E"
              secureTextEntry={isSecure}
              right={<TextInput.Icon icon={isSecure ? "eye" : "eye-off"} color='#52D094' onPress={() => setIsSecure(!isSecure)} />}
              keyboardType="number-pad"
            />

            {/*{msgError && <Text style={[styles.textError, { color: '#F00', marginTop: 10 }]}>{msgError}</Text>}*/}
            <TouchableOpacity
              style={[styles.btnGreenLight, { marginTop: 16, zIndex: 100 }]}
              onPress={handleLogin}
            >
              <Text style={styles.textSubmitWhite}>Entrar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('RecuperaSenha')}>
              <Text style={[styles.label, { color: '#52D094', marginTop: 16, fontSize: 14 }]}>Esqueceu sua senha?</Text>
            </TouchableOpacity>

            <View style={{ flexDirection: 'row', zIndex: 1, alignItems: 'center', marginTop: 16 }}>
              <Text style={[styles.label, { color: '#52D094', marginTop: 16, fontSize: 14 }]}>Não tem cadastro?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('CadastroScreen')}>
                <Text style={[styles.label, { color: '#279260', marginTop: 16, fontSize: 14 }]}>{'  '}Cadastre-se aqui</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Animatable.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export default LogarScreen

