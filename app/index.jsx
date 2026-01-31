import {useEffect} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,

} from "react-native";
import { Link ,useRouter} from 'expo-router';
import { BlurView } from "expo-blur";
import COLORS from "../constants/Colors.js"
import styles from "../styles/styles.js"
import {ThemeView,ThemeSBtn,ThemeText} from "../themes/themeView.jsx"
import GradientText from "../themes/gradientText.jsx"
import {onAuthStateChanged} from "firebase/auth"
import {auth} from "../config/firebase"
import {userDetailContex} from "../contex/userDetailContex"
import {useContext} from 'react'

/* ================= SCREEN ================= */

export default function OnboardingScreen() {
  

  const {userDetail,setUserDetail} = useContext(userDetailContex)
  useEffect(() => {
const unsubscribe =  onAuthStateChanged(auth,(user)=>{
    if(user){
      console.log("user", user)
      
       setUserDetail(user.data)
       router.replace("(tab)/home")
    }
    else{
      console.log("user",user)
    }
  })
  return unsubscribe;
  }, []);
  console.log({
  ThemeView,
  ThemeText,
  ThemeSBtn,
});
const router = useRouter()
  return (
    <ThemeView style={styles.container} 
    colors={[
        "#4a0459",
        "#0f1b3d",
        "#0f1b3d",
        "#0f1b3d",
        "#0f1b3d",
        "#0f1b3d",
        "#0f1b3d",
        "#0f1b3d",
        "#4a0459",
      ]}
    start={{ x: 0, y: 1 }}  end={{ x: 1, y: 1 }}>

      {/* Logo / Abstract Placeholder */}
<View style={styles.logoWrapper}>
       <View style={styles.box}>
       <Image source ={require("../assets/images/logoFu.png")} style={styles.logoBlob} />
      <View style={[styles.box,{
                alignSelf: 'center',
      }]}>
     <Text style={styles.title}>
       Start<GradientText colors={['#4a0459', '#850b7f','#aaa404' ,'#aa044c']} style={styles.title}> Learning</GradientText>at your University
      </Text>
       <Text style={styles.description}>
          Post, react and start conversations that bring good vibes only.
        </Text>
        </View>
        </View>


</View>

      {/* Content */}
 <View  style={styles.box}>
      
        {/* CTA */}
        
        <ThemeSBtn style={styles.primaryBtn} onPress={()=>{router.push("(tab)/home")}}>
            
          <Text style={[styles.title,{ fontSize: 18,fontWeight:'500'}]} >👑 Get Started</Text>
           
        </ThemeSBtn>
       
       

            <ThemeSBtn style={styles.primaryBtn} onPress={()=>{router.push("(auth)/login")}}>
            
          <Text style={[styles.title,{ fontSize: 18, fontWeight: ' 900', }]}>
            Add an existing account
          </Text>
                  </ThemeSBtn>  






       
 </View>
    </ThemeView>
  );
}


/* ================= COLORS ================= */

