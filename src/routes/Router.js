import React, { useContext, useState, useEffect } from 'react'
import AuthStack from './AuthStack'
import AppStack from './AppStack'
import PlanStack from './PlanStack'
import { AuthContext } from '../contexts/auth'

const Router = () => {

    const { changeState, logado, getObject, setUser } = useContext(AuthContext);

    const [tkn, setTkn] = useState(false)
    const [usr, setUsr] = useState(false)

    const [isVerified, setIsVerified] = useState(logado)

    useEffect(() => {
        const checkLoginStatus = async () => {
            const verifica = await getObject('@logado')
            if (verifica === true) {
                const usuario = await getObject('@usuario')
                const toquen = await getObject('@token')

                setTkn(toquen)
                setUsr(usuario)
                setIsVerified(true)
            } else {
                setTkn(false)
                setUsr(false)
                setIsVerified(false)
            }
        };
        checkLoginStatus();
    }, [changeState]);

    if (isVerified && usr && tkn) {
        if (usr.posicao === 'inativo') {
            return <PlanStack />
        }
        return <AuthStack />
    } else {
        return <AppStack />
    }
}
export default Router