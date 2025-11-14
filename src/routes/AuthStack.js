import React, { useContext } from 'react'
import { View, Text, TouchableOpacity, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardAuth from '../../ScreenAuth/DashboardAuth'
import MyAccount from '../../ScreenAuth/MyAccount';
import Conquistas from '../../ScreenAuth/Conquistas'
import Diario from '../../ScreenAuth/Diario'
import Comunidade from '../../ScreenAuth/Comunidade'
import Financeiro from '../../ScreenAuth/Financeiro';
import CadastroPerfil from '../../ScreenAuth/CadastroPerfil';
import AddAtividade from '../../ScreenAuth/AddAtividade'
import QuestoesScreen from '../../Screen/QuestoesScreen'
import EncerrarConta from '../../ScreenAuth/EncerrarConta'

const Stack = createNativeStackNavigator();

const AuthStack = () => {
    const headerStyle = {
        width: '100%',
        backgroundColor: '#023341',
        headerTintColor: '#FFF',
    }
    const LogoTitle = () => {
        return (
            <Image
                style={{ width: 180, height: 35 }}
                source={require('../assets/logo.png')}
                resizeMode="contain"
            />
        );
    };

    return (
        <Stack.Navigator screenOptions={({ route }) => {
            switch (route.name) {
                case 'DashboardAuth':
                    return {
                        headerShown: false,
                        headerTitle: () => (
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-start' }}>
                                <Image
                                    source={require('../assets/logo.png')}
                                    style={{ width: 108, height: 35, }}
                                />
                            </View>
                        ),
                        headerRight: () => (
                            <TouchableOpacity>
                                <Ionicons name="notifications" size={30} color="#407590" />
                            </TouchableOpacity>
                        ),
                        ...headerStyle,
                    };
                    case 'MyAccount':
                    return {
                        headerShown: false,
                        headerTitle: () => (
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-start' }}>
                                <Image
                                    source={require('../assets/logo.png')}
                                    style={{ width: 108, height: 35, }}
                                />
                            </View>
                        ),
                        headerRight: () => (
                            <TouchableOpacity>
                                <Ionicons name="notifications" size={30} color="#407590" />
                            </TouchableOpacity>
                        ),
                        ...headerStyle,
                    };
                default:
                    return {
                        headerShown: false,
                    };
            }
        }}>
            <Stack.Screen name="DashboardAuth" component={DashboardAuth} />
            <Stack.Screen name="MyAccount" component={MyAccount} />
            <Stack.Screen name="Conquistas" component={Conquistas} />
            <Stack.Screen name="Diario" component={Diario} />
            <Stack.Screen name="Comunidade" component={Comunidade} />
            <Stack.Screen name="Financeiro" component={Financeiro} />
            <Stack.Screen name="CadastroPerfil" component={CadastroPerfil} />
            <Stack.Screen name="AddAtividade" component={AddAtividade} />
            <Stack.Screen name="QuestoesScreen" component={QuestoesScreen} />
            <Stack.Screen name="EncerrarConta" component={EncerrarConta} />
        </Stack.Navigator>
    )
    
}
export default AuthStack