import React, { useState, useEffect, useContext } from 'react'
import { Text, View, Platform, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, Keyboard, Image, KeyboardAvoidingView, TouchableWithoutFeedback, Dimensions } from 'react-native';
import styles from '../src/style'
import * as Animatable from 'react-native-animatable'
import { AuthContext } from "../src/contexts/auth"
import { validate } from 'gerador-validador-cpf'
import { Ionicons, FontAwesome } from "@expo/vector-icons"
import { TextInput } from 'react-native-paper'
import OverlayComponent from '../src/components/OverlayComponent';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { mask, unMask, currency } from 'remask'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment, { isDuration } from 'moment'
import TabBottom from '../src/components/TabBottom';

const Diario = ({ navigation }) => {

    const { user, signOut, getObject, listaAtividades } = useContext(AuthContext)
    const insets = useSafeAreaInsets()
    const { height } = Dimensions.get('window')

    const [overlayVisible, setOverlayVisible] = useState(false)
    const [value, setValue] = useState('aberto');
    const [lista, setLista] = useState([])

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', async () => {
            //setLoading(true)
            const usuario = await getObject('@usuario')
            const atividades = await listaAtividades(usuario.id)
            setLista(atividades.dados)
            //setLoading(false)
            setTimeout(() => {
                //setLoading(false);
            }, 1000);
        })
        return unsubscribe
    }, [navigation])

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: '#FFF' }]}>
            {overlayVisible && <OverlayComponent />}

            <ScrollView style={styles.scrollView}>
                <View style={styles.wrapperTopImage}>
                    <Animatable.Image
                        delay={300}
                        animation="flipInY"
                        style={{ width: '100%', resizeMode: 'contain', maxHeight: 200 }}
                        source={require('../src/assets/plano-acao.png')}
                    />
                </View>

                <View style={styles.wrapperMessages}>
                    <Text style={[styles.label, { marginBottom: 10, textAlign: 'center' }]}>Plano de Ação</Text>
                    {/*lista.length === 0 ? (
                        <Text style={styles.noActivitiesText}>Nenhuma atividade</Text>
                    ) : (
                        lista.map((atividade, index) => (
                            <View key={index} style={styles.activityContainer}>
                                <Text style={styles.label}>{atividade.titulo}</Text>
                                <Text style={[styles.textRegular, { fontWeight: '900' }]}>Comentários:</Text>
                                <Text style={styles.textRegular}>{atividade.comentarios}</Text>
                                <Text style={[styles.textRegular, { fontWeight: '900' }]}>Dúvidas:</Text>
                                <Text style={styles.textRegular}>{atividade.duvidas}</Text>
                                <Text style={[styles.textRegular, { fontWeight: '900' }]}>Posição:</Text>
                                <Text style={styles.textRegular}>{atividade.posicao}</Text>
                            </View>
                        ))
                    )*/}

                    <Text style={[styles.paragraph]}>
                        Obrigado por acreditar nesse projeto. Se você chegou até aqui, entendo que você está realmente disposto a mudar de vida.</Text>
                    <Text style={[styles.paragraph]}>
                        Diferente de outros aplicativos, este aqui propõe um plano de ação para ser seguido, passo-a-passo. Não pule etapas.</Text>
                    <Text style={[styles.paragraph]}>
                        Este plano de ação combina ferramentas tecnológicas, estratégias baseadas em evidências e suporte social para ajudar você a parar de fumar de forma eficaz e sustentável.</Text>
                    <Text style={[styles.paragraph]}>
                        Lembrando que tudo isso aqui vale tanto para o cigarro convencional quanto para o cigarro eletrônico.</Text>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>1.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Escolha a data de parar de fumar</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Escolha uma data nos próximos 7 a 14 dias, no máximo 1 mês.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Marque o dia em um calendário físico ou digital para criar um compromisso pessoal. Isto é de fundamental importância para o seu sucesso.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>2.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Participe do grupo de apoio (WhatsApp). Lá encontrará outras pessoas com o mesmo objetivo e dificuldades, e a troca de experiências será transformadora.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>3.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Prepare-se para o dia marcado. Tenha em mente os motivos pelos quais você quer parar de fumar: melhorar sua saúde, economizar dinheiro, servir de exemplo para seus filhos/netos. Anote seus objetivos e deixe-os em um local visível.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>4.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Jogue fora isqueiros, cinzeiros, não tenha nenhum maço ou cigarro sobrando em casa ou no trabalho.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>5.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Identifique os gatilhos e planeje estratégias</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Faça uma lista de situações ou emoções que desencadeiam o desejo de fumar (ex.: estresse, café, socialização). Elabore estratégias para lidar com esses gatilhos:</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Estresse: Praticar respiração profunda.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Café: Trocar por outra bebida nos primeiros dias.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Socialização: Avise amigos que você está parando.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>6.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>No dia de parar de fumar</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Acordar e não fumar. Você já passou a noite toda sem fumar, a missão agora é aumentar esse tempo.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Se necessário faça uso da reposição de nicotina (adesivo, pastilha ou goma de mascar)</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Procure ficar ocupado, experimente caminhar ou outros exercícios e hobbies.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Beba bastante água e sucos.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Evite situações em que o desejo de usar tabaco seja forte.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Fique longe de pessoas que estejam fumando.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Beba menos álcool ou evite-o completamente.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Pense em como você pode mudar sua rotina. Use uma rota diferente para ir ao trabalho. Beba chá em vez de café. Tome café da manhã em um lugar diferente ou coma alimentos diferentes.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>7.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Enfrentando os primeiros dias. Gerenciando os sintomas de abstinência (fissura).</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Beba água e mantenha-se hidratado.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Mastigue algo saudável (ex.: cenoura, chicletes sem açúcar).</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Pratique atividades físicas leves para reduzir a ansiedade.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>8.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Técnicas de redirecionamento. Quando sentir vontade de fumar, use a técnica dos 4 Ds:</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Delay (Adie): Espere 5-10 minutos antes de agir.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Drink Water (Beba Água): Hidratação reduz a vontade de fumar.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Deep Breathing (Respiração Profunda): Faça 10 respirações lentas.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Do Something Else (Faça Outra Coisa): Encontre uma atividade alternativa.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>9.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Manutenção a longo prazo. Lembre-se regularmente dos ganhos de saúde, economia e qualidade de vida ao parar de fumar.</Text>
                    </View>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Celebre cada marco (ex.: 1 dia, 1 semana, 1 mês).</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Planeje pequenas recompensas, como um presente ou atividade que você gosta, usando o dinheiro economizado.</Text>
                    </View>

                    <View style={styles.linhaNumeral}>
                        <Text style={[styles.paragraph, { marginRight: 5, marginVertical: 0 }]}>10.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Envolva-se continuamente no grupo de apoio. Participe ativamente de conversas e compartilhe seu progresso para inspirar outros.</Text>
                    </View>

                    <Text style={[styles.paragraph, { fontWeight: 'bold', marginTop: 20 }]}>BÔNUS/EXTRAS</Text>

                    <Text style={[styles.paragraph, { fontFamily: 'poppinsMedium' }]}>Terapia Comportamental</Text>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Utilize técnicas de Terapia Cognitivo-Comportamental (TCC) para identificar pensamentos automáticos que levam ao cigarro.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Exemplos de pensamentos desafiadores:</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>“Estou estressado, preciso fumar” → Substitua por “O estresse vai passar e eu posso enfrentá-lo sem fumar.”</Text>
                    </View>

                    <Text style={[styles.paragraph, { fontFamily: 'poppinsMedium' }]}>Avaliação com a Escala de Fagerström</Text>

                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>*</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Objetivo: Avaliar o nível de dependência de nicotina.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>*</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Ação: Preencha a escala de Fagerström (Teste de dependência de nicotina na página inicial do app PareAgora!) para determinar o grau de dependência. Baseado no resultado:</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Baixa Dependência (0-4): Foco maior em estratégias comportamentais.</Text>
                    </View>
                    <View style={styles.linhaDot}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>-</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Média a Alta Dependência (5-10): Considere suporte medicamentoso, como reposição de nicotina (adesivos/gomas) ou medicamentos prescritos (ex.: bupropiona).</Text>
                    </View>

                    <Text style={[styles.paragraph, { fontFamily: 'poppinsMedium', marginBottom: 20 }]}>Resumo: os 4 pilares para o sucesso</Text>


                    <View style={[styles.linhaDot, { marginBottom: 10 }]}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>1.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Comprometimento pessoal: Escolha uma data e siga com determinação.</Text>
                    </View>
                    <View style={[styles.linhaDot, { marginBottom: 10 }]}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>2.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Ferramentas tecnológicas: Use aplicativos e redes sociais para monitorar e obter suporte.</Text>
                    </View>
                    <View style={[styles.linhaDot, { marginBottom: 10 }]}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>3.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Evidências científicas: Combine estratégias comportamentais e, se necessário, medicamentos.</Text>
                    </View>
                    <View style={[styles.linhaDot, { marginBottom: 10 }]}>
                        <Text style={[styles.paragraph, { marginRight: 3, marginVertical: 0 }]}>4.</Text>
                        <Text style={[styles.paragraph, { marginVertical: 0 }]}>Rede de apoio: Busque ajuda e motive-se com outras pessoas na mesma jornada.</Text>
                    </View>

                    <Text style={[styles.paragraph, { marginTop: 10 }]}>Parar de fumar é uma decisão transformadora e cada esforço conta. Com este plano, você terá uma estrutura clara para alcançar e manter o sucesso.</Text>
                </View>

                <TouchableOpacity
                    style={[styles.btnGreenLight, { marginTop: 20, marginBottom: 140 }]}
                    onPress={() => navigation.navigate('CadastroScreen')}
                >
                    <Text style={[styles.textSubmitWhite, { fontSize: 20 }]}>Quero ser VIP!</Text>
                </TouchableOpacity>

            </ScrollView>

            <TabBottom navigation={navigation} screen={'Diario'} />
            
        </SafeAreaView>
    )
}
export default Diario