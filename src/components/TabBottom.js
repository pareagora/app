import React, { useState, useEffect, useContext } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { AuthContext } from '../contexts/auth'
import styles from '../style'
import { Ionicons } from "@expo/vector-icons"

const TabBottom = ({ screen, navigation }) => {

    const { signOut } = useContext(AuthContext)
    
    const activeColor = '#52D094' 
    const color = '#888'

    return (
        <View style={styles.lineBottom}>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => screen !== 'DashboardAuth' ? navigation.navigate('DashboardAuth') : null}>
                    <Ionicons name={'home'} size={35} style={{ color: screen === 'DashboardAuth' ? activeColor : color }} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => screen !== 'Diario' ? navigation.navigate('Diario') : null}>
                <Ionicons name={'calendar-outline'} size={35} style={{ color: screen === 'Diario' ? activeColor : color }} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => screen !== 'Conquistas' ? navigation.navigate('Conquistas') : null}>
                <Ionicons name={'gift-outline'} size={35} style={{ color: screen === 'Conquistas' ? activeColor : color }} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => screen !== 'Comunidade' ? navigation.navigate('Comunidade') : null}>
                <Ionicons name={'people-outline'} size={38} style={{ color: screen === 'Comunidade' ? activeColor : color }} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => screen !== 'MyAccount' ? navigation.navigate('MyAccount') : null}>
                <Ionicons name={'settings-outline'} size={35} style={{ color: screen === 'MyAccount' ? activeColor : color }} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.btnBottom}
                onPress={() => signOut()}>
                <Ionicons name={'power'} size={35} style={{ color: '#F00' }} />
            </TouchableOpacity>
        </View>
    )
}
export default TabBottom