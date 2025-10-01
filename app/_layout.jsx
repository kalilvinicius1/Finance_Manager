import { Stack } from "expo-router";
import GlobalState from "../contexts/GlobalState";

export default function RootLayout(){
    return(
        <GlobalState>
            <Stack>
                <Stack.Screen name="(tabs)" options={{headerShown: false}}/> 
                <Stack.Screen name="+not-found"/> 
            </Stack>
        </GlobalState>
    )
}