import React, { createContext, useState, useEffect } from 'react'
import { navigation, useNavigation } from '@react-navigation/native'
import { Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import config from '../../src/config'
import moment from 'moment'
import * as SQLite from 'expo-sqlite';
import NetInfo from '@react-native-community/netinfo'


export const AuthContext = createContext({})

function AuthProvider({ children }) {

    const [rede, setRede] = useState(true)
    const [db, setDb] = useState(null);

    NetInfo.configure({
        reachabilityUrl: 'https://clients3.google.com/generate_204',
        reachabilityTest: async (response) => response.status === 204,
        reachabilityLongTimeout: 30 * 1000,
        reachabilityShortTimeout: 5 * 1000,
        reachabilityRequestTimeout: 15 * 1000,
        reachabilityShouldRun: () => true,
        shouldFetchWiFiSSID: true,
        useNativeReachability: false
    })

    useEffect(() => {
        NetInfo.fetch().then(state => {
            if (rede !== state.isConnected) {
                setRede(!!state.isConnected && !!state.isInternetReachable)
            }
        });

        const unsubscribe = NetInfo.addEventListener(state => {
            if (rede !== state.isConnected) {
                setRede(!!state.isConnected && !!state.isInternetReachable)
            }
        });

        return () => {
            unsubscribe();
        };
    }, [])

    const navigation = useNavigation()

    const [user, setUser] = useState(null)
    const [token, setToken] = useState(false)
    const [changeState, setChangeState] = useState(false)
    const [logado, setLogado] = useState(false)

    async function signOut() {
        setUser(null)
        setToken(false)
        await removeValue('@usuario')
        await removeValue('@token')
        await removeValue('@logado')
        setChangeState(!changeState)
        return true
    }

    async function signIn(login, senha) {
        const acesso = await getToken(login, senha)
        await removeValue('@token')
        await removeValue('@logado')
        if (acesso.status === 200) {
            await storeObject('@token', acesso.token)
            await storeObject('@usuario', acesso.usuario)
            await storeObject('@logado', true)
            setToken(acesso.token)
            setUser(acesso.usuario)
            setLogado(true)
            setChangeState(!changeState)
        } else {
            setToken(false)
            setUser(null)
        }
        return acesso
    }

    const signOn = async (dados) => {
        let form_data = JSON.stringify({
            cpf: dados.cpf,
            login: dados.login,
            senha: dados.senha,
            email: dados.email,
            celular: dados.celular,
            nome: dados.nome,
            grupo: 3,
            data_parar: dados.data_parar,
            quantos_dia: dados.quantos_dia,
            quantos_maco: dados.quantos_maco,
            valor: dados.valor
        })
        let response = await fetch(config.site_url + '/webservice/api/salva-cadastro-inicial/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();

        await removeValue('@usuario')
        await removeValue('@token')
        await removeValue('@logado')

        if (json.status === 200) {
            let usuario = {
                id: json.dados.id,
                login: json.dados.login,
                nome: json.dados.nome,
                groupid: json.dados.groupid,
                dados_parar: json.dados.dados_parar,
                posicao: json.dados.posicao,
                status: 200
            }
            let data = {
                token: json.token,
                user: usuario
            }
            await storeObject('@token', json.token)
            await storeObject('@usuario', usuario)
            await storeObject('@logado', true)
            setToken(json.token)
            setUser(usuario)
            setLogado(true)
            setChangeState(!changeState)
            return data
        }
        return json
    }

    async function checkLogin() {
        const tkn = await getObject('@token')
        const usr = await getObject('@usuario')
        if (tkn) {
            setToken(tkn)
        }
        if (usr) {
            setUser(usr)
        }
        return tkn
    }

    async function getToken(login, senha) {
        let form_data = JSON.stringify({ login, senha });
        let response = await fetch(config.site_url + '/webservice/api/authentication/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();

        return json;
    }

    const formatNumber = (amount, decimalCount = 2, decimal = ",", thousands = ".") => {
        try {
            decimalCount = Math.abs(decimalCount);
            decimalCount = isNaN(decimalCount) ? 2 : decimalCount;

            const negativeSign = amount < 0 ? "-" : "";

            let i = parseInt(amount = Math.abs(Number(amount) || 0).toFixed(decimalCount)).toString();
            let j = (i.length > 3) ? i.length % 3 : 0;

            return negativeSign + (j ? i.substr(0, j) + thousands : '') + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + thousands) + (decimalCount ? decimal + Math.abs(amount - i).toFixed(decimalCount).slice(2) : "");
        } catch (e) {
            console.log(e)
        }
    }

    const getMessages = async (segundos) => {
        let form_data = JSON.stringify({ segundos });
        let response = await fetch(config.site_url + '/webservice/api/retorna-mensagens/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();;

        return json;
    }

    const salvaPlano = async () => {
        let form_data = JSON.stringify({ id: user.id });
        let response = await fetch(config.site_url + '/webservice/api/contrata-plano/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();;

        if (json.status === 200) {
            await storeObject('@usuario', json.dados)
            await storeObject('@token', json.token)
            setUser(json.dados)
            setToken(json.token)
            setChangeState(!changeState)
        }
        return json;
    }

    const updateCadastro = async (dados) => {
        let form_data = JSON.stringify({
            id: dados.id,
            //cpf: dados.cpf,
            email: dados.email,
            celular: dados.celular,
            nome: dados.nome,
            data_parar: dados.data_parar,
            quantos_dia: dados.quantos_dia,
            quantos_maco: dados.quantos_maco,
            valor: dados.valor,
            posicao: dados.posicao
        })
        try {
            let response = await fetch(config.site_url + '/webservice/api/atualiza-cadastro/', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: form_data
            });
            let json = await response.json()

            await removeValue('@usuario')
            await removeValue('@token')
            await removeValue('@logado')

            if (json.status === 200) {
                let usuario = {
                    id: json.dados.id,
                    login: json.dados.login,
                    nome: json.dados.nome,
                    email: json.dados.email,
                    celular: json.dados.celular,
                    groupid: json.dados.groupid,
                    dados_parar: json.dados.dados_parar,
                    data_parar: json.dados.dados_parar.data_parar,
                    quantos_dia: json.dados.dados_parar.quantos_dia,
                    quantos_maco: json.dados.dados_parar.quantos_maco,
                    valor: json.dados.dados_parar.valor,
                    cpf: json.dados.cpf,
                    posicao: json.dados.posicao,
                }
                let data = {
                    token: json.token,
                    user: usuario,
                    status: 200
                }
                await storeObject('@token', json.token)
                await storeObject('@usuario', usuario)
                await storeObject('@logado', true)
                setToken(json.token)
                setUser(usuario)
                setLogado(true)
                setChangeState(!changeState)

                return data
            }

        } catch (error) {
            console.log(error)
            return error
        }
        return json
    }

    const saveAtividade = async (dados) => {
        let form_data = JSON.stringify({ dados });
        console.log(form_data)
        let response = await fetch(config.site_url + '/webservice/api/salva-atividade/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();

        if (json.status === 200) {
            await storeObject('@atividades', json.dados)
        }
        return json;
    }

    const listaAtividades = async (id_membro) => {
        let form_data = JSON.stringify({ id_membro });
        let response = await fetch(config.site_url + '/webservice/api/retorna-lista-atividades/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();

        if (json.status === 200) {
            await storeObject('@atividades', json.dados)
        }
        return json;
    }

    const retornaQuiz = async (id_membro) => {
        let form_data = JSON.stringify({ id_membro });
        let response = await fetch(config.site_url + '/webservice/api/retorna-quiz/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();
        console.log('retorno quiz', json)
        return json;
    }

    const resetPassword = async (email) => {
        let form_data = JSON.stringify({ email });
        let response = await fetch(config.site_url + '/webservice/api/recupera-senha/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: form_data
        });
        let json = await response.json();
        return json
    }

    const excluirConta = async () => {
        const usuario = await getObject('@usuario')
        let form_data = JSON.stringify({ login: usuario.login });
        let response = await fetch(config.site_url + '/webservice/api/excluir-conta/', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: form_data
        });
        let json = await response.json();
        return json
    }
    /*
    const _createSql = async () => {
        return new Promise((resolve, reject) => {
            db.transaction(
                (tx) => {
                    tx.executeSql(
                        "create table if not exists mensagens (id integer primary key not null,titulo text,texto text,short text,data text,lido text)"
                    );
                    tx.executeSql(
                        "create table if not exists informacoes (id integer primary key not null,titulo text,tipo text,texto text,short text,timestamp text,size text)"
                    );
                    tx.executeSql(
                        "create table if not exists pontos (id integer primary key not null,nome text,endereco text,latitude text,longitude text,point_x text,point_y text,dados text,timestamp text,posicao text)"
                    );
                    tx.executeSql(
                        "create table if not exists expotoken (id integer primary key not null,token text,data text)"
                    )
                    //tx.executeSql(
                    //    "create table if not exists pontos (id integer primary key not null,origin blob,destination blob)"
                    //);
                    //tx.executeSql("drop table if exists mensagens");
                },
                null,
                resolve("criado"),
            );
        });
    }
    */





    const storeValue = async (key, value) => {
        try {
            await AsyncStorage.setItem(key, value)
        } catch (e) {
            console.log(e)
        }
        return true
    }

    const storeObject = async (key, value) => {
        try {
            const jsonValue = JSON.stringify(value)
            await AsyncStorage.setItem(key, jsonValue)
        } catch (e) {
            console.log(e)
        }
        return true
    }

    const getValue = async (key) => {
        try {
            const value = await AsyncStorage.getItem(key)

            if (value !== null) {
                return value
            }
        } catch (e) {
            console.log(e)
        }
        return false
    }

    const getObject = async (key) => {
        try {
            const jsonValue = await AsyncStorage.getItem(key)
            return jsonValue != null ? JSON.parse(jsonValue) : null;
        } catch (e) {
            console.log(e)
        }
        return true
    }

    const removeValue = async (key) => {
        try {
            await AsyncStorage.removeItem(key)
        } catch (e) {
            console.log(e)
        }
        return true
    }

    const createTables = (database) => {
        if (database) {
            database.transaction(tx => {
                tx.executeSql(
                    "CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY NOT NULL, nome TEXT, email TEXT);",
                    [],
                    () => { console.log("Tabela criada com sucesso!"); },
                    (tx, error) => { console.log("Erro ao criar tabela: ", error); }
                );
            });
        } else {
            console.log("Erro: O banco de dados não foi inicializado.");
        }
    };

    return (
        <AuthContext.Provider
            value={{
                getValue,
                storeValue,
                storeObject,
                getObject,
                removeValue,
                changeState,
                logado,

                signIn,
                signOut,
                signOn,
                checkLogin,
                token,
                user,
                rede,
                getMessages,
                formatNumber,
                salvaPlano,
                updateCadastro,
                saveAtividade,
                listaAtividades,
                resetPassword,
                retornaQuiz,
                excluirConta,
            }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider