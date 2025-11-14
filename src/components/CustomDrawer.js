import React, { useState, useEffect, useContext } from 'react'
import { View, Alert, Text, ImageBackground, Image, TouchableOpacity } from 'react-native'
import { DrawerItemList, DrawerContentScrollView } from '@react-navigation/drawer'
import { AuthContext } from '../contexts/auth'
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../style'

const CustomDrawer = (props) => {

    const navigation = useNavigation();

    const { signOut, user, token } = useContext(AuthContext)
    const [avatar, setAvatar] = useState(user && user.nome ? user.nome : null)

    /*
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            let vlr = await checkAuth()
            vlr.user.nome === undefined ? setAvatar('') : setAvatar(vlr.user.nome)
        })
        return unsubscribe
    }, [user.nome])
    */

    const sair = () => {
        signOut()
        props.navigation.toggleDrawer();
    }

    return (
        <View style={styles.containerDrawer}>
            <DrawerContentScrollView {...props}
                contentContainerStyle={{ backgroundColor: '#FFF', }}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
            <Text style={styles.lineDev}>Versão Dev 1.0.0 - 20230910</Text>
            <View style={styles.wrapperDrawer}>

                <TouchableOpacity
                    style={styles.btnSignOut}
                    onPress={() => sair()}
                >
                    <Ionicons
                        name={'power'}
                        size={22}
                        style={{ marginLeft: 10, marginRight: 10, color: '#4E4E4E', }}
                    />
                    <Text style={styles.label}>Sair</Text>
                </TouchableOpacity>

            </View>

        </View>
    )
}
export default CustomDrawer