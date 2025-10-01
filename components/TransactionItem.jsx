import { StyleSheet, Text, View } from "react-native"
import { globalStyles } from "../styles/globalStyles"

export default function TransactionItem(){
    const example = {
      id: 1,
      category: "food",
      date:"December 17, 1995 03:24:00",
      description: "Marmita",
      value: 50.01
    }
    
    
    return(
        <View  style = {styles.itemContainer}>
            <View style = {styles.textContainer}>
                <Text style = {globalStyles.secondaryText}>03/03/2025</Text>
                <View  style = {styles.bottomLineContainer}>
                    <Text style = {globalStyles.primaryText}>Marmita</Text>
                    <Text style = {globalStyles.negativeText}>R$ 40,00 </Text>
                </View>
                <View />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    itemContainer:{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        paddingBottom: 4
    },
    textContainer:{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        marginLeft: 12,
        paddingVertical: 8
    },
    bottomLineContainer:{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"

    }
})