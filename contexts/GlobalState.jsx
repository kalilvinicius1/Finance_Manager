import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useEffect, useState } from "react"

export const MoneyContext = createContext()

export default function GlobalState({ children }){
    const [transaction, setTransaction] = useState([])

    useEffect(() => {
        const getAsyncStorage = async() =>{
            try{
                const storedTransaction = await AsyncStorage.getItem("transaction")
                if (storedTransaction) {
                    setTransaction(JSON.parse(storedTransaction))
                }
            } catch(e){
                console.log(e)
            }
        }
        getAsyncStorage()
    }, [])
    return(
        <MoneyContext.Provider value={[transaction, setTransaction]}>
            {children}
        </MoneyContext.Provider>
    )
}