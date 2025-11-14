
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

const MyAccount = ({ navigation }) => {

    const { signOut, getObject } = useContext(AuthContext)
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
                const formattedPhone = formatPhone(usuario.celular);
                setFormatedCelular(formattedPhone)

            }
            setOverlayVisible(false)
            setTimeout(() => {
                setOverlayVisible(false);
            }, 1000);
        })
        return unsubscribe
    }, [navigation])

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {/*overlayVisible && <OverlayComponent />*/}

            <ScrollView style={styles.scrollView}>
                <View style={styles.wrapperTopImage}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/config.png')}
                    />
                </View>

                <View style={styles.wrapperMessages}>
                    <View style={styles.row}>
                        <Text style={[styles.label, { textAlign: 'center', marginBottom: 20 }]}>Perfil</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('CadastroPerfil')}>
                            <Ionicons name="create" size={24} color="#52D094" />
                        </TouchableOpacity>
                    </View>

                    {/* Informações do usuário */}
                    <View style={styles.infoContainer}>
                        <Text style={[styles.mediumText, { fontWeight: '900' }]}>Nome:{'  '}</Text>
                        <Text style={styles.mediumText}>{usuario?.nome}</Text>
                    </View>

                    <View style={styles.infoContainer}>
                        <Text style={[styles.mediumText, { fontWeight: '900' }]}>E-mail:{'  '}</Text>
                        <Text style={styles.mediumText}>{usuario?.email}</Text>
                    </View>

                    <View style={styles.infoContainer}>
                        <Text style={[styles.mediumText, { fontWeight: '900' }]}>Celular:{'  '}</Text>
                        <Text style={styles.mediumText}>{formatedCelular}</Text>
                    </View>

                    <View style={[styles.row, { marginTop: 30 }]}>
                        <Text style={styles.label}>Histórico Financeiro</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Financeiro')}>
                            <Ionicons name="eye" size={24} color="#52D094" />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={[styles.btnGreenLight, { marginTop: 100, zIndex: 100 }]}
                        onPress={() => navigation.navigate('EncerrarConta')}>
                        <Text style={styles.textSubmitWhite}>Encerrar Minha Conta</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <TabBottom navigation={navigation} screen={'MyAccount'} />

        </SafeAreaView>
    )
}

export default MyAccount

