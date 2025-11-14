import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, Dimensions, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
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
import moment from 'moment'

let { width, height } = Dimensions.get("window");

const ChoosePlan = ({ route, navigation }) => {
    const { user,salvaPlano } = useContext(AuthContext)

    const [login, setLogin] = useState('')
    const [senha, setSenha] = useState('')
    const [msgError, setMsgError] = useState('')
    const [loading, setLoading] = useState(false)
    const [visible, setVisible] = useState(false)
    const [formatedCpf, setFormatedCpf] = useState('100.628.518-02')
    const [isSecure, setIsSecure] = useState(true)
    const [isSecureConf, setIsSecureConf] = useState(true)
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [value, setValue] = useState('R$ 0,00')
    const [qtdDia, setQtdDia] = useState('')
    const [qtdMaco, setQtdMaco] = useState('')

    const handleChoose = async () => {
        setLoading(true)
        const salvar = await salvaPlano()
        setLoading(false)
    }

    return (
        <SafeAreaView style={[styles.containerSign, { backgroundColor: '#FFF' }]}>
            <OverlayComponent visible={loading} />
            <StatusBar style="auto" />

            <View style={styles.planoTop}>
                <Animatable.View
                    delay={300}
                    animation="flipInY"><Image
                        style={styles.planoLogo}
                        source={require('../src/assets/logo.png')}
                    />
                </Animatable.View>
            </View>

            <View style={styles.contentPlano}>
                <View>
                    <Text style={[styles.heading, { textAlign: 'center', color: '#52D094' }]}>
                        Contrate o plano{'\n'} e entre para o nosso Grupo VIP!</Text>
                    <View style={styles.linhaVip}>
                        <Text style={styles.label}>Por apenas </Text>
                        <Text style={[styles.label, { fontSize: 20, color: '#52D094' }]}>R$ 12,34 </Text>
                        <Text style={styles.label}>mensais</Text>
                    </View>
                    <Text style={[styles.regularText, { textAlign: 'center' }]}>* Pague com PIX ou CC</Text>
                </View>
                <TouchableOpacity
                    style={[styles.btnGreenLight, { marginTop: 16 }]}
                    onPress={handleChoose}
                >
                    <Text style={styles.textSubmitWhite}>Confirmar Acesso</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}
export default ChoosePlan