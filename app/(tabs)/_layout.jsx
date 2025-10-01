import { FontAwesome } from "@expo/vector-icons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function TabsLayout() {
    return(
        <Tabs        
        screenOptions = {{
            headerStyle: {backgroundColor: "#37BF81"},
            headerTintColor: "#FFFFFF",
            headerTitleAlign: "center",
            tabBarActiveTintColor: "#37BF81",
            tabBarHideOnKeyboard: true,
            tabBarStyle:{
              height: 60,
              paddingTop: 5
            },
            tabBarButton: (props) => 
              <TouchableOpacity {...props} 
                activeOpacity={0.8}
              />
        }}>
 <Tabs.Screen
              name="index" 
              options={{ title: "Transações", 
              tabBarIcon: ({color}) => 
                <FontAwesome 
                  size={28} 
                  name="dollar" 
                  color={color} 
                />
            }}/> 
            <Tabs.Screen
              name="adicionar" 
              options={{ 
                title: "",
                tabBarIcon: () => (
                  <View  style={styles.addButton}>
                    <MaterialIcons
                      size={40} 
                      name="add" 
                      color="white"
                    />
                  </View>
                )
            }}/>
            <Tabs.Screen
              name="resumo" 
              options={{ title: "Resumo", 
              tabBarIcon: ({color}) => 
              <MaterialIcons 
                name="pie-chart" 
                size={28} 
                color={color}
              />
            }}/>
        </Tabs>
    )
  }

  
const styles = StyleSheet.create({
  addButton:{
    display: "flex",
    alignItems: "center",
    justifyContent:"center",
    height: 64,
    width: 64,
    borderRadius: 32,
    backgroundColor: "#37BF81",
    padding: 12
  }
})