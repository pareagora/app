import React, { useContext } from 'react'
import { AuthContext } from "../contexts/auth"
import { createDrawerNavigator } from '@react-navigation/drawer';
import CustomDrawer from '../components/CustomDrawer'

import WelcomeScreen from '../../Screen/WelcomeScreen'
import LogarScreen from '../../Screen/LogarScreen'
import StartScreen from '../../Screen/StartScreen'
import QuantosScreen from '../../Screen/QuantosScreen'
import MacoScreen from '../../Screen/MacoScreen'
import CustoMacoScreen from '../../Screen/CustoMacoScreen'
import PrimeiroMesScreen from '../../Screen/PrimeiroMesScreen'
import SplashScreen from '../../Screen/SplashScreen'
import ResultadoScreen from '../../Screen/ResultadoScreen'
import CadastroScreen from '../../Screen/CadastroScreen'
import RecuperaSenha from '../../Screen/RecuperaSenha'
import QuestoesScreen from '../../Screen/QuestoesScreen'
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

const AppStack = () => {

    const { token } = useContext(AuthContext)

    return (
        <Drawer.Navigator drawerContent={props => <CustomDrawer {...props} />}
            screenOptions={{
                drawerPosition: 'left',
                headerShown: false,
                drawerActiveBackgroundColor: '#C97901',
                drawerActiveTintColor: '#FFF',
                drawerInactiveTintColor: '#333',
                drawerStyle: {
                    backgroundColor: '#183241',
                },
                headerStyle: {
                    backgroundColor: 'transparent',
                },
                headerTitleStyle: {
                    color: '#FFF',
                },
                headerTintColor: '#000',
            }}
        >

            <Drawer.Screen
                name="SplashScreen"
                component={SplashScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="WelcomeScreen"
                component={WelcomeScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="StartScreen"
                component={StartScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="LogarScreen"
                component={LogarScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="QuantosScreen"
                component={QuantosScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="MacoScreen"
                component={MacoScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="CustoMacoScreen"
                component={CustoMacoScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="PrimeiroMesScreen"
                component={PrimeiroMesScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="ResultadoScreen"
                component={ResultadoScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="CadastroScreen"
                component={CadastroScreen}
                options={({ navigation }) => ({
                    title: "",
                    drawerItemStyle: { height: 0 },
                    drawerLabelStyle: { color: '#FFF' },
                    headerTitleStyle: {
                        color: "#FFF",
                    },
                    headerLeft: () => (
                        <Ionicons size={0} />
                    ),
                    headerRight: () => (
                        <Ionicons
                            name={'menu'}
                            size={44}
                            style={{ marginLeft: 10, color: '#FFF' }}
                            onPress={() => navigation.openDrawer()}
                        />
                    ),
                })}
            />
            <Drawer.Screen
                name="RecuperaSenha"
                component={RecuperaSenha}
            />
            <Drawer.Screen
                name="QuestoesScreen"
                component={QuestoesScreen}
            />
        </Drawer.Navigator >
    )

}
export default AppStack