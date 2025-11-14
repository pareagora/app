import React from 'react'
import { View, Text } from 'react-native'
import LottieView from 'lottie-react-native'
import styles from '../src/style'


export default function SplashScreen({ navigation }) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
            <LottieView source={require('../src/assets/splash.json')}
                autoPlay
                loop={false}
                speed={1}
                style={{ width: '100%', height: '100%' }}
                onAnimationFinish={() => navigation.navigate('WelcomeScreen')}
            />
            <Text style={[styles.heading, { position: 'absolute', top: 150 }]}>
                Parabéns!
            </Text>
            <Text style={[styles.label, { position: 'absolute', bottom: 150 }]}>
                Parar de Fumar é a sua melhor decisão!
            </Text>
        </View>
    )
}