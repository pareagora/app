import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Linking, Alert } from 'react-native';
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

const Comunidade = ({ route, navigation }) => {
    const { user,signOut } = useContext(AuthContext)
    const insets = useSafeAreaInsets()

    const [overlayVisible, setOverlayVisible] = useState(false)

    const handleOpenWhatsApp = async () => {
        const whatsappGroupUrl = 'https://chat.whatsapp.com/BbF0XxqL2nZ59IYChZpDd1?mode=wwt'
        
        try {
            const canOpen = await Linking.canOpenURL(whatsappGroupUrl)
            
            if (canOpen) {
                await Linking.openURL(whatsappGroupUrl)
            } else {
                Alert.alert(
                    'Erro',
                    'Não foi possível abrir o WhatsApp. Verifique se o aplicativo está instalado.',
                    [{ text: 'OK' }]
                )
            }
        } catch (error) {
            Alert.alert(
                'Erro',
                'Ocorreu um erro ao tentar abrir o WhatsApp.',
                [{ text: 'OK' }]
            )
        }
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}

            <ScrollView style={styles.scrollView}>
                <View style={styles.wrapperTopImage}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/comunidade.png')}
                    />
                </View>

                <View style={styles.wrapperMessages}>
                    <Text style={[styles.label, { textAlign: 'center', marginVertical: 20 }]}>Junte-se à nossa comunidade e compartilhe experiências com outras pessoas que já conseguiram parar de fumar ou que estão passando pelo mesmo processo.</Text>
                    
                    <TouchableOpacity 
                        style={{ marginTop: 40, alignItems: 'center' }}
                        onPress={handleOpenWhatsApp}>
                        <Ionicons name="logo-whatsapp" size={44} color="#52D094" />
                    </TouchableOpacity>
                </View>

            </ScrollView>

            <TabBottom navigation={navigation} screen={'Comunidade'}/>
            
        </SafeAreaView>
    )
}
export default Comunidade