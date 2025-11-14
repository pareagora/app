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
import { mask, unMask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'

const Financeiro = ({ route, navigation }) => {
    const { user } = useContext(AuthContext)

    const [overlayVisible, setOverlayVisible] = useState(false)
    const handleBack = async () => {
        navigation.navigate('MyAccount')
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}
            <StatusBar style="auto" />
            <TouchableOpacity
                style={styles.btnBack}
                onPress={() => handleBack()}
            >
                <Ionicons name="arrow-back-sharp" size={25} color="#407590" />
            </TouchableOpacity>
            <View style={styles.wrapperTop}>
                <Animatable.Image
                    delay={300}
                    animation="flipInY"
                    style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                    source={require('../src/assets/clock.png')}
                />
            </View>

            <View style={styles.wrapperBottom}>
                <View style={styles.row}>
                    <Text style={styles.label}>Lista de Entradas Financeiras</Text>
                </View>

                <View style={{ flexDirection: 'row', width: '100%', alignItems: 'flex-start', marginTop: 40 }}>
                    <Text style={styles.label}>Nenhuma entrada financeira</Text>
                </View>
            </View>
        </SafeAreaView>
    )
}
export default Financeiro