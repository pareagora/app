import React, { useState, useEffect, useContext } from "react"
import { View, Text, ScrollView, Image, KeyboardAvoidingView, Platform, ActivityIndicator, Keyboard, TouchableOpacity } from 'react-native'
import { TextInput, RadioButton, Divider } from 'react-native-paper'
import { StatusBar } from "expo-status-bar"
import { SafeAreaView } from "react-native-safe-area-context"
import styles from '../src/style'
import { AuthContext } from "../src/contexts/auth"
import { Ionicons } from "@expo/vector-icons"
import * as Animatable from 'react-native-animatable'
import { mask, unMask } from 'remask'
import validate from 'validate.js'
import ModalComponent from '../src/components/ModalComponent'

const RecuperaSenha = ({ navigation }) => {

    const { resetPassword } = useContext(AuthContext)

    const [modalVisible, setModalVisible] = useState(false)
    const [titleModal, setTitleModal] = useState('')
    const [contentModal, setContentModal] = useState('')
    const [email, setEmail] = useState(null)
    const constraints = {
        email: {
            email: true,
        },
    }

    const handleBack = async () => {
        navigation.navigate('LogarScreen')
    }

    const closeModal = () => {
        setModalVisible(false);
    };

    const isEmail = (value) => {
        return !validate({ email: value }, constraints);
    }

    const handleAccess = async () => {
        let valida = true

        if (email === null) {
            setModalVisible(true)
            setTitleModal('Atenção:')
            setContentModal('O e-mail não pode ficar em branco.')
            return
        } else {
            valida = isEmail(email)
            if (!valida) {
                setModalVisible(true)
                setTitleModal('Atenção:')
                setContentModal('Digite um e-mail válido.')
                return
            }
        }
        const reset = await resetPassword(email)
        console.log('rese', reset)
        //return

        if (reset.status === 200) {
            setModalVisible(true)
            setTitleModal('Nova senha enviada!')
            setContentModal('Uma nova senha foi enviada para o endereço de e-mail cadastrado.')
            setTimeout(() => {
                navigation.navigate('LoginScreen')
            }, 3000)
        } else {
            setModalVisible(true)
            setTitleModal('Atenção:')
            setContentModal(reset.mensagem)
        }
    }

    return (
        <SafeAreaView style={styles.containerFull}>
            <ModalComponent visible={modalVisible} closeModal={closeModal} title={titleModal} content={contentModal} />

            <Animatable.View
                style={styles.lineHeadRecover}
                delay={300}
                animation="flipInY">
                <TouchableOpacity
                    style={[styles.btnBack, { position: 'absolute', left: '3%' }]}
                    onPress={() => handleBack()}
                >
                    <Ionicons name="arrow-back-sharp" size={25} color="#407590" />
                </TouchableOpacity>
                <Text style={[styles.heading, { color: '#FFF' }]}>Recuperar senha</Text>
            </Animatable.View>

            <View style={styles.containerRecover}>

                <Text style={[styles.label, { marginTop: 30, marginBottom: 30 }]}>Informe o seu e-mail de cadastro para redefinir a senha. Uma
                    mensagem será enviada para você confirmar a alteração!
                </Text>
                <TextInput
                    label="Seu e-mail de cadastro"
                    mode="outlined"
                    style={styles.inputLoginPaper}
                    outlineColor="#3E646E"
                    activeOutlineColor="#023341"
                    textColor="#3E646E"
                    onChangeText={(text) => { setEmail(text) }}
                    value={email}
                    //left={<TextInput.Icon icon="id-card" style={{ paddingTop: 10 }} size={25} />}
                    keyboardType="email-address"
                />
                <TouchableOpacity
                    style={[styles.btnGreenLight, { marginTop: 30 }]}
                    onPress={handleAccess}
                >
                    <Text style={styles.textSubmitWhite}>Reenviar Senha</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}
export default RecuperaSenha