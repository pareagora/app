import React, { useContext } from 'react'
import { View, Text, TouchableOpacity, Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ChoosePlan from '../../ScreenAuth/ChoosePlan'

const Stack = createNativeStackNavigator();

const PlanStack = () => {
    const headerStyle = {
        width: '100%',
        backgroundColor: '#023341',
        headerTintColor: '#FFF',
    }

    return (
        <Stack.Navigator screenOptions={({ route }) => {
            switch (route.name) {
                case 'ChoosePlan':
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
            <Stack.Screen name="ChoosePlan" component={ChoosePlan} />
        </Stack.Navigator>
    )
}
export default PlanStack