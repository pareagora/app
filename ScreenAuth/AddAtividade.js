import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput, RadioButton } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mask, unMask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'


const AddAtividade = ({ navigation, route }) => {

    const { signOn, signOut, saveAtividade, checkLogin, getObject, updateCadastro, storeObject, user, token } = useContext(AuthContext)

    const [msgError, setMsgError] = useState('')
    const [loading, setLoading] = useState(true)
    const [dados, setDados] = useState([]);
    const [value, setValue] = useState('aberto')

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            setLoading(false)
            

            setLoading(false)
        })
        return unsubscribe
    }, [navigation])

    const updateFields = async (indice, valor) => {
        if (indice === 'comentarios') {
            setDados({ ...dados, comentarios: valor })
        } else if (indice === 'duvidas') {
            setDados({ ...dados, duvidas: valor })
        }
    }

    const handleBack = async () => {
        navigation.navigate('Diario')
    }

    const handleSave = async () => {
        setMsgError('')
        const usr = await getObject('@usuario')
        //setLoading(false)
        //setVisible(true)setMsgError
        let msg = ''
        const valores = dados
        dados.id_membro = usr.id

        value !== '' ? valores.posicao = value : ''

        //console.log('value',value)
        //console.log('daos add',valores)

        //return

        dados.comentarios === '' || dados.comentarios === undefined ? msg += 'Faça o seu comentário' : ''
        dados.duvidas === '' || dados.duvidas === undefined ? msg += '\nDescreva as suas dúvidas' : ''

        if (msg == '') {
            const response = await saveAtividade(dados)
            //setLoading(false)

            if (response.status === 200) {
                navigation.navigate('Diario')
                return
            } else {
                setMsgError(response.mensagem)
                return
            }

        } else {
            //setLoading(false)
            setMsgError(msg)
        }
        //setLoading(false)
        //setVisible(false)
        return true
    }

    return (
        <SafeAreaView style={[styles.containerSign, { backgroundColor: '#FFF' }]}>
            <OverlayComponent visible={loading} />
            <StatusBar style="auto" />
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
                    <Text style={[styles.label, { color: '#023341', paddingTop: 60, textAlign: 'center' }]}>Inclua uma nova atividade</Text>

                    <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'space-between', backgroundColor: '#FFF' }}>
                        <TextInput
                            label="Comentarios"
                            mode="outlined"
                            style={[styles.inputFlatMulti, { marginTop: 20 }]}
                            numberOfLines={4}
                            outlineColor="#3E646E"
                            activeOutlineColor="#023341"
                            textColor="#3E646E"
                            onChangeText={(text) => { updateFields('comentarios', text) }}
                            value={dados?.comentarios}
                            keyboardType="default"
                        />
                        <TextInput
                            label="Dúvidas"
                            mode="outlined"
                            style={[styles.inputFlatMulti, { marginTop: 20 }]}
                            numberOfLines={4}
                            outlineColor="#3E646E"
                            activeOutlineColor="#023341"
                            textColor="#3E646E"
                            onChangeText={(text) => { updateFields('duvidas', text) }}
                            value={dados?.duvidas}
                            keyboardType="default"
                        />
                        <Text style={[styles.label, { marginTop: 30 }]}>Selecione um status:</Text>

                        <View style={styles.radioGroup}>
                            <RadioButton
                                value="aberto"
                                status={value === 'aberto' ? 'checked' : 'unchecked'}
                                onPress={() => setValue('aberto')}
                                color="#52D094" // Cor do botão selecionado
                            />
                            <Text style={styles.radioLabel}>Aberto</Text>
                            <RadioButton
                                value="concluído"
                                status={value === 'concluído' ? 'checked' : 'unchecked'}
                                onPress={() => setValue('concluido')}
                                color="#52D094" // Cor do botão selecionado
                            />
                            <Text style={styles.radioLabel}>Concluído</Text>
                            <RadioButton
                                value="informacao"
                                status={value === 'informacao' ? 'checked' : 'unchecked'}
                                onPress={() => setValue('informacao')}
                                color="#52D094" // Cor do botão selecionado
                            />
                            <Text style={styles.radioLabel}>Informação</Text>
                        </View>
                        {msgError && <Text style={[styles.regularText, { color: '#F00', marginTop: 10 }]}>{msgError}</Text>}
                        <TouchableOpacity
                            style={[styles.btnGreenLight, { marginTop: 20 }]}
                            onPress={handleSave}
                        >
                            <Text style={styles.textSubmitWhite}>Salvar Atividade</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </ScrollView>
            </Animatable.View>
        </SafeAreaView>
    );
}
export default AddAtividade

