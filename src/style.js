import { StyleSheet, Dimensions } from "react-native"
//import { RFPercentage, RFValue } from "react-native-responsive-fontsize"
import { withSafeAreaInsets } from "react-native-safe-area-context";

let { width, height } = Dimensions.get("window");
let numberGrid = 2;
let widthGrid = (width - 45) / numberGrid;
let itemHeight = height / 3 - 100;
let middleHight = height / 2 - 100;
let height60 = height * 0.6

const iconMsgSize = height < 600 ? 25 : 30
const wrapIconMsg = height < 600 ? 40 : 50

const accent = '#EA5015'
const darkGreen = '#279260'


const style = StyleSheet.create({

    /* CONTAINERS */
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center'
    },
    containerFull: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#52D094',
    },
    containerRecover: {
        backgroundColor: '#F2F2F2',
        flex: 1,
        justifyContent: 'flex-start',
        paddingTop: 40,
        paddingLeft: '3%',
        paddingRight: '3%',
        width: '100%',
    },
    flex1: {
        flex: 1,
    },
    flex3: {
        flex: 3,
    },
    containerSign: {
        flex: 1,
        backgroundColor: accent,
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: '100%',
        paddingTop: 20,
        paddingBottom: 20,
        paddingRight: '3%',
        paddingLeft: '3%',
    },
    containerForm: {
        flex: 1,
        width: '100%',
        paddingStart: '5%',
        paddingEnd: '5%',
        justifyContent: 'center',
        padding: 0,
        paddingTop: 30,
    },
    activityContainer: {
        width:'100%',
        marginBottom: 16,
        padding: 16,
        backgroundColor: '#f9f9f9',
        borderWidth:1,
        borderColor:'#CCC',
        borderRadius: 8,
        elevation: 1, // Para Android
        shadowColor: '#000', // Para iOS
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
    },
    noActivitiesText: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
        color: '#888',
      },
    modalStyle: {
        backgroundColor: '#FFF',
        height: 0.5 * height,
        maxHeight: 0.5 * height,
        padding: 10,
        margin: '5%',
        borderRadius: 15,
        flex: 1,
        justifyContent: 'space-between',
    },
    lineReturn: {
        flex: 1,
        alignItems: 'flex-start',
        width: '100%',
        height: 30,
        maxHeight: 30,
        zIndex: 10000,
    },
    lineKey: {
        width: '90%',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 50,
        minHeight: 50,
    },
    lineBottom: {
        height: height * 0.1,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingRight: '3%',
        paddingLeft: '3%',
        borderWidth: 1,
        borderColor: '#023341',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: '#FFF'
    },
    lineHeadRecover: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 0,
        marginTop: 0,
        height: 50,
        minHeight: 100,
        paddingLeft: '3%',
        paddingRight: '3%'
    },
    lineBloqueto: {
        flexDirection: 'row', 
        justifyContent: 'space-between'
    },
    linhaVip: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
    },
    linhaNumeral: {
        flexDirection:'row',
        alignItems:'flex-start',
        marginLeft:0
    },
    linhaDot: {
        flexDirection:'row',
        alignItems:'flex-start',
        marginLeft:14
    },
    row: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 8,
        borderBottomColor: '#52D094',
        borderBottomWidth: 1,
        paddingTop: 10,
    },
    infoContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        marginVertical: 4,
    },
    tecla: {
        width: '32%',
        maxWidth: '32%',
        borderWidth: 1,
        borderColor: '#E7E7E7',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
        marginBottom: 5,
    },
    modal: {
        flex: 1,
        justifyContent: 'center',
        padding: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    innerModal: {
        flex: 1,
        justifyContent: 'space-between',
        marginTop: '20%',
        marginBottom: '40%',
        marginLeft: '2%',
        marginRight: '2%',
        backgroundColor: 'white',
        borderRadius: 10,
    },
    innerContent: {
        flex: 1,
        backgroundColor: '#FFF',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
    },


    /* WRAPPERS */
    wrapperLogo: {
        flex: 1,
        marginTop: 0,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        backgroundColor: 'transparent'
    },
    wrapperWelcome: {
        flex: 1,
        marginTop: 0,
        justifyContent: 'center',
        alignItems: 'center',
        width: '80%',
        backgroundColor: 'transparent',
        resizeMode: 'contain'
    },
    wrapperContent: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        width: '90%',
    },
    wrapperSelect: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '90%',
        paddingBottom: 40,
    },
    wrapperTeclado: {
        width: '100%',
        backgroundColor: '#FFF',
        flex: 1,
        alignItems: 'center',
        paddingBottom: 40,
    },
    wrapperTop: {
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        height: height * 0.3,
        maxHeight: height * 0.3,
        backgroundColor: '#FFF',
    },
    wrapperTopImage: {
        height: 220, 
        paddingTop: 30,
        backgroundColor: '#FFF',
    },
    wrapperBottom: {
        width: '90%',
        justifyContent: 'space-between',
        alignItems: 'center',
        //height: height * 0.67,
        //maxHeight: height * 0.67,
        backgroundColor: '#FFF',
    },
    wrapperMessages: {
        backgroundColor: '#FFF',
        width: '100%',
        paddingTop: 10
    },
    blocoPrazo: {
        height: 105,
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    wrapperForm: {
        flex: 2,
        justifyContent: "center",
        backgroundColor: '#FFF',
        width: '100%',
        padding: '5%',
    },
    wrapperModal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '3%',
        paddingRight: '3%',
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        width: '100%'
    },
    wrapperBtnModal: {
        height: 60,
        marginTop: 20,
    },
    wrapperCountDown: {
        height: 100, 
        justifyContent: 'center',
        backgroundColor: '#FFF',
    },
    modalContent: {
        width: '90%',
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: '#FFF',
        borderRadius: 10,
        zIndex: 10,
    },
    lineHead: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingTop: 0,
        marginTop: 0,
        height: 50,
        minHeight: 50,
    },
    planoTop: {
        height: height * 0.3,
        paddingTop: 60,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    contentPlano: {
        height: height * 0.7,
        backgroundColor: '#FFF',
        width: '100%',
        justifyContent: 'space-evenly',
        paddingHorizontal: '5%',
        paddingBottom: 60
    },
    messageQuiz: {
        backgroundColor: '#F54', 
        height: 50, 
        marginTop: 10, 
        marginBottom: 10, 
        borderRadius: 10, 
        padding: 10,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },

    /*
    wrapperLinhaDash: {
        flex: 1,
        height: 80,
        maxHeight: 80,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        width: '90%',
        padding: 10,
        borderRadius: 10,
        borderColor: '#E2E2E2',
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 10,
        backgroundColor: '#FFF',
    },
    */

    /* BOTOES */
    btnGreenLight: {
        backgroundColor: '#52D094',
        height: 55,
        maxHeight: 55,
        width: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 5,
        marginBottom: 5,
    },
    btnDisabled: {
        backgroundColor: '#DDD',
        height: 55,
        maxHeight: 55,
        width: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 5,
        marginBottom: 5,
    },
    btnWhite: {
        backgroundColor: '#FFF',
        height: 55,
        maxHeight: 55,
        width: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 5,
        marginBottom: 5,
        borderColor: '#E2E2E2',
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 10,
    },
    btnBottom: {
        width: 50,
        height: 50,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
    },
    btnCloseModal: {
        flex: 0,
        right: 10,
        alignSelf: "flex-end",
        alignItems: "flex-end",
        backgroundColor: "transparent",
    },
    btnBorder: {
        borderColor: '#52D094',
        borderWidth: 1,
        borderRadius: 10,
        width: '100%',
        minWidth: '100%',
        flex: 1,
        height: 45,
        maxHeight: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnBack: {
        backgroundColor: '#E7E7E7',
        height: 40,
        width: 40,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        left: '5%',
        top: 30,
        zIndex: 100,
    },
    btnStandard: {
        backgroundColor: accent,
        height: 55,
        minHeight: 55,
        maxHeight: 55,
        width: '100%',
        minWidth: '100%',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginTop: 5,
        marginBottom: 5,
        borderColor: '#E2E2E2',
        borderWidth: 1,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 20,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 6,
    },
    btnShare: {
        position: 'absolute',
        top: 40,
        right: 0,
        zIndex: 100
    },

    /*
    btnInput: {
        width: '100%',
        height: 50,
        flex: 1,
        borderWidth: 1,
        borderColor: '#888',
        marginTop: 10,
        marginBottom: 0,
        borderRadius: 3,
        justifyContent: 'center',
        paddingLeft: 15,
    },
    btnSumbit: {
        backgroundColor: accent,
        height: 55,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    btnSignOut: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        height: 40,
        maxHeight: 40,
        minHeight: 40,
        backgroundColor: '#FFF',
        flex: 1,
        flexDirection: 'row'
    },
    btnValues: {
        flex: 1,
        flexDirection: 'row',
        marginTop: 8,
        marginBottom: 8,
        height: 100,
        padding: 10,
        borderRadius: 10,
        borderColor: '#E2E2E2',
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 10,
        backgroundColor: '#FFF',
    },
    */



    /* COMPONENTS */
    inputLogin: {
        fontSize: 14,
        color: '#333',
        width: '100%',
        backgroundColor: '#FFF',
    },
    inputContainer: {
        width: '100%',
        borderWidth: 1.5,
        borderColor: '#023341',
        borderRadius: 8,
        marginBottom: 10,
        backgroundColor: '#FFF',
    },
    inputFlatMulti: {
        borderRadius: 0,
        borderTopLeftRadius: 30,
        borderBottomLeftRadius: 30,
        borderTopRightRadius: 30,
        borderBottomRightRadius: 30,
        backgroundColor: '#FFF',
        height:100,
    },
    logo: {
        width: '30%',
        maxWidth: '30%',
        resizeMode: 'contain'
    },
    planoLogo: {
        width: height * 0.2,
        height: height * 0.2,
        resizeMode: 'contain'
    },
    iconDash: {
        width: 40,
        height: 40,
    },
    textInput: {
        height: 40,
        marginLeft: 5,
        backgroundColor: "#FCC",
    },
    division: {
        height: 200,
    },
    bloqueto: {
        width: '46%',
        maxWidth: '46%',
        height: height * 0.22,
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom:10,
        padding: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 10,/**/
        borderRadius: 10,
        backgroundColor: '#FFF'
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioLabel: {
        marginRight: 16,
        fontSize: 16,
    },


    /* TEXTOS */
    heading: {
        color: '#2E2E2E',
        fontSize: 20,
        fontFamily: 'poppinsMedium',
    },
    label: {
        color: '#6E6E6E',
        fontSize: 16,
        fontFamily: 'poppinsMedium',
    },
    regularText: {
        color: '#4E4E4E',
        fontSize: 12,
        fontFamily: 'poppinsLight',
    },
    mediumText:{
        color: '#4E4E4E',
        fontSize: 14,
        fontFamily: 'poppinsMedium',
    },
    textSubmitWhite: {
        color: 'white',
        fontSize: 16,
        letterSpacing: 1,
        fontFamily: 'poppinsBold',
    },
    numpad: {
        fontSize: 18,
        color: '#4E4E4E',
        fontFamily: 'poppinsLight',
    },
    textoHeaderModal: {
        fontFamily: 'fonteMedium',
        fontSize: 18,
        color: accent,
    },
    textoRegularModal: {
        fontSize: 16,
        color: accent,
        lineHeight: 24,
    },
    textoBtn: {
        fontFamily: 'fonteMedium',
        fontSize: 22,
        color: '#FFF'
    },
    paragraph: {
        fontSize: 16,
        color: '#4E4E4E',
        fontFamily: 'poppinsLight',
        marginVertical: 10,
    },

    perguntaContainer: {
        marginBottom: 10,
    },
    pergunta: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    radioContainer: {
        flexDirection: 'row', // Alinha o RadioButton e o texto na horizontal
        alignItems: 'center', // Centraliza verticalmente
        marginBottom: 4, // Espaçamento entre as opções
    },
    radioLabel: {
        marginLeft: 8, // Espaçamento entre o RadioButton e o texto
    },
    scrollView: {
        width: '100%',
        paddingHorizontal: '5%',
        marginBottom: 10
    },
})
export default style