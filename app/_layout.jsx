import UserDetailContex from '../contex/userDetailContex';
import { Stack } from "expo-router";
import { useFonts} from "expo-font"
import {userDetailContex} from "../contex/userDetailContex.jsx"
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {useState} from "react"
export default function Layout() {
  const [loaded,error] = useFonts({
      "jetXBold":require("../fonts/JetBrainsMonoNL-ExtraBold.ttf"),
      "lexend_B": require("../fonts/Lexend-ExtraBold.ttf"),
      "lexend_L": require("../fonts/Lexend-ExtraLight.ttf")
    })
    const [userDetail,setUserDetail]=useState()
    
  return (
    <userDetailContex.Provider value ={{userDetail,setUserDetail}}> 
    <SafeAreaProvider>
   <Stack  screenOptions={{
        headerShown: false,
      }}  >

      
    </Stack>
    </SafeAreaProvider>
    </userDetailContex.Provider>
  );
}