import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useRef, useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../components/button";
import CategoryPicker from "../../components/CategoryPicker";
import DatePicker from "../../components/DatePicker";
import DescriptionInput from "../../components/DescriptionInput";
import ValueInput from "../../components/ValueInput";
import { initialForm } from "../../constants/initialForm";
import { MoneyContext } from "../../contexts/GlobalState";
import { globalStyles } from "../../styles/globalStyles";



export default function Index(){

    const [form, setForm] = useState(initialForm)
    const [transaction, setTransaction] = useContext(MoneyContext)
    const valueInputRef = useRef()

    const setAsyncStorage = async(data) => {
        try{
            await AsyncStorage.setItem("transaction", JSON.stringify(data))
        } catch(e){
            console.log(e)
        }
    }

    const addTransaction = async () => {
        const newTransaction = {id: transaction.length + 1, ...form}
        const updatedTransactions = [...transaction, newTransaction]
        setTransaction(updatedTransactions)
        setForm(initialForm)
        await setAsyncStorage(updatedTransactions)
        Alert.alert("Transação adicionada com sucesso!")
      }

    return(
        <SafeAreaView style={globalStyles.screenContainer}>
            <ScrollView style={globalStyles.content}>
                <KeyboardAvoidingView style={styles.form}>
                    <DescriptionInput form={form} setForm={setForm} valueInputRef={valueInputRef}/>
                    <ValueInput form={form} setForm={setForm} valueInputRef={valueInputRef}/>
                    <DatePicker form={form} setForm={setForm} />
                    <CategoryPicker form={form} setForm={setForm}/>
                </KeyboardAvoidingView>
                <Button onPress={addTransaction}/>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    form:{
        gap: 12,
        marginBottom: 40,
        marginTop: 10
    }
})