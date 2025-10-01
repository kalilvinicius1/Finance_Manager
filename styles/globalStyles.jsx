import { StyleSheet } from "react-native";


export const globalStyles = StyleSheet.create({
    screenContainer:{
        display: "flex", 
        flex: 1,
        alignItems: "center"
    },
    content: {
        gap: 12,
        paddingVertical: 12,
        paddingHorizontal: 20
    },
    input:{
        width: 320,
        height: 40,
        borderRadius: 10,
        paddingHorizontal: 16,
        borderColor:"#D9D9D9",
        borderWidth: 1,
        flexGrow:1,
      },
      inputLabel: {
        color: "#5A5A5A",
        marginBottom: 5,
        fontSize: 20,
    },
    line:{
        backgroundColor: "#B1B1B1",
        height: 1
    },
    primaryText:{
        fontSize: 16, 
        color: "#666666"
    },
    secondaryText:{
        fontSize: 12,
        color: "#B1B1B1"
    },
    positiveText:{
        fontSize: 16,
        color: "#37BF81"
    },
    negativeText:{
        fontSize: 16,
        color: "#DA5567"
    }
})