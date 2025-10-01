import { Text, TextInput, View } from "react-native";
import { globalStyles } from "../styles/globalStyles";

export default function DescriptionInput({ form, setForm, valueInputRef }){
    return(
        <View>
            <Text style={globalStyles.inputLabel}>
                Descrição
            </Text>
        <TextInput 
            value={form.description} 
            onChangeText={(text) => setForm({...form, description:text})}
            returnKeyType="next"
            onSubmitEditing={() => valueInputRef.current.focus()}
            style={globalStyles.input}
        >
        </TextInput>
        </View>
    )
}