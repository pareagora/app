
import React, { useEffect, useContext, useState, useRef } from 'react'
import { Text, View, Image, Platform, BackHandler, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import config from '../src/config'
import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import moment from 'moment'
import OverlayComponent from "../src/components/OverlayComponent"
import { mask, currency } from 'remask'
import TabBottom from '../src/components/TabBottom';


const EncerrarConta = ({ navigation }) => {

    const { signOut, getObject,excluirConta} = useContext(AuthContext)
    const insets = useSafeAreaInsets()

    const [usuario, setUsuario] = useState({})
    const [formatedCelular, setFormatedCelular] = useState('')
    const [selectedImage, setSelectedImage] = useState(null)
    const [overlayVisible, setOverlayVisible] = useState(true)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            //setOverlayVisible(true)
            const usuario = await getObject('@usuario')
            if (usuario !== undefined) {
                setUsuario(usuario)

            }
            setOverlayVisible(false)
            setTimeout(() => {
                setOverlayVisible(false);
            }, 1000);
        })
        return unsubscribe
    }, [navigation])

    const handleExclusao = async() => {
        const response = await excluirConta()
        if (response.status === 200) {
            await signOut()
        }
        else {
            Alert.alert('Erro', 'Erro ao excluir conta')
        }
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {/*overlayVisible && <OverlayComponent />*/}
            <View style={{ position: 'absolute', top: 70, left: '5%' }}>
                <TouchableOpacity
                    style={styles.lineReturn}
                    onPress={() => navigation.navigate('MyAccount')}
                >
                    <Ionicons name='arrow-back-circle-outline' size={30} />
                </TouchableOpacity>
            </View>
            <ScrollView style={styles.scrollView}>
                <View style={styles.wrapperTopImage}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/welcome.png')}
                    />
                </View>

                <View style={styles.wrapperMessages}>

                    <View style={[styles.row, { marginTop: 30 }]}>
                        <TouchableOpacity onPress={() => navigation.navigate('EncerrarConta')}>
                            <Text style={styles.label}>Encerrar Minha Conta</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ padding: 20 }}>
                        <Text style={[styles.heading, { marginBottom: 10 }]}>Excluir Conta Permanentemente</Text>

                        <Text style={[styles.mediumText, { marginBottom: 15 }]}>
                            <Text style={[styles.mediumText, { fontWeight: 'bold' }]}>Atenção:</Text> Esta ação é irreversível.
                        </Text>

                        <Text style={[styles.mediumText, { marginBottom: 15, fontWeight: 'bold' }]}>Ao solicitar a exclusão da sua conta, você está optando por:</Text>

                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Remoção total dos dados: Todos os seus dados pessoais, histórico e informações serão
                            permanentemente apagados dos nossos sistemas</Text>
                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Perda irreversível: Esta ação não poderá ser desfeita - você perderá acesso a todo seu conteúdo permanentemente</Text>
                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Dados coletados: Serão eliminados todos os dados que coletamos durante seu uso do aplicativo</Text>

                        <Text style={[styles.mediumText, { marginVertical: 15, fontWeight: 'bold' }]}>Antes de prosseguir, saiba que:</Text>

                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Sua solicitação será processada em até 72 horas</Text>
                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Cumpriremos com a LGPD (Lei Geral de Proteção de Dados)</Text>
                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>• Você receberá um e-mail de confirmação da exclusão</Text>

                        <Text style={[styles.mediumText, { marginVertical: 15, fontWeight: 'bold' }]}>Precisa de ajuda?</Text>

                        <Text style={[styles.mediumText, { marginBottom: 5 }]}>Se estiver com dúvidas ou problemas, nossa equipe de suporte
                            está disponível para ajudar antes que você tome esta decisão permanente.
                        </Text>

                        <TouchableOpacity
                            style={[styles.btnGreenLight, { marginTop: 100, zIndex: 100,backgroundColor: '#F54' }]}
                            onPress={handleExclusao}>
                            <Text style={styles.textSubmitWhite}>Confirmar Exclusão</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

        </SafeAreaView>
    )
}

export default EncerrarConta

