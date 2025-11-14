import React, { useState, useEffect, useContext } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import styles from '../../src/style'
import { Ionicons } from "@expo/vector-icons"

const TecladoNumerico = (props) => {

    const [valor, setValor] = useState(0)

    const handleChange = (vlr) => {
        let atual = valor
        if (vlr === '-') {
            if (valor.length == undefined) {
                atual = 0
            } else {
                atual = valor.replace(/.$/, '')
            }

        } else {
            if (valor != 0) {
                atual = `${valor}${vlr}`
            } else {
                atual = vlr
            }
        }
        atual == '' ? atual = 0 : ''
        setValor(atual)
        props.handleResult(atual)
    }

    return (
        <View style={styles.wrapperTeclado}>
            <View style={styles.lineKey}>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(1)}>
                    <Text style={styles.numpad}>1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(2)}>
                    <Text style={styles.numpad}>2</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(3)}>
                    <Text style={styles.numpad}>3</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.lineKey}>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(4)}>
                    <Text style={styles.numpad}>4</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(5)}>
                    <Text style={styles.numpad}>5</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(6)}>
                    <Text style={styles.numpad}>6</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.lineKey}>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(7)}>
                    <Text style={styles.numpad}>7</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(8)}>
                    <Text style={styles.numpad}>8</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(9)}>
                    <Text style={styles.numpad}>9</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.lineKey}>
                <TouchableOpacity
                    style={styles.tecla}
                >
                    <Text style={styles.numpad}></Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange(0)}>
                    <Text style={styles.numpad}>0</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tecla}
                    onPress={() => handleChange('-')}>
                    <Text style={styles.numpad}><Ionicons name='backspace-outline' size={30} /></Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default TecladoNumerico