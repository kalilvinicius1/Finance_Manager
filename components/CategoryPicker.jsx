import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, View } from "react-native";
import { categories } from "../constants/categories";
import { globalStyles } from "../styles/globalStyles";

export default function CategoryPicker({ form, setForm }){
    return(
        <View>
            <Text 
                style={globalStyles.inputLabel}
            >
                Categoria
            </Text>
            <View 
                style = {styles.Picker}
            >
                <Picker
                    selectedValue={form.category}
                    onValueChange={(itemValue) => setForm({...form, category:itemValue})}
                >
                    <Picker.Item 
                        label={categories.income.displayName} 
                        value={categories.income.name}
                    />
                    <Picker.Item 
                        label={categories.food.displayName} 
                        value={categories.food.name}
                    />
                    <Picker.Item 
                        label={categories.home.displayName} 
                        value={categories.home.name}
                    />
                    <Picker.Item 
                        label={categories.education.displayName} 
                        value={categories.education.name}
                    />
                    <Picker.Item 
                        label={categories.travel.displayName} 
                        value={categories.travel.name}
                    />
                    
                </Picker>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Picker:{
        display: "flex",
        justifyContent: "center",
        height: 44,
        borderColor: "#D9D9D9",
        borderWidth: 1,
        borderRadius: 8,
        flexGrow: 1
    }
})