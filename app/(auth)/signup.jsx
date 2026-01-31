import React from 'react';
import { Image, View, Text, StyleSheet, TextInput,KeyboardAvoidingView,Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';


import {ThemeView,ThemeSBtn} from "../../themes/themeView.jsx";
import {useContext,useState} from "react";
import styles from "../../styles/styles";
import {Link} from "expo-router";
import {auth,db} from "../../config/firebase";
import {userDetailContex} from "../../contex/userDetailContex.jsx"
import { SafeAreaView ,useSafeAreaInsets} from 'react-native-safe-area-context';
import {setDoc,doc,serverTimestamp} from "firebase/firestore"
import {createUserWithEmailAndPassword} from "firebase/auth";
const Signup = () => {
  const [email, setEmail] = useState("");
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  //const {userDetail,setUserDetail} = useContext(userDetailContex)
  const handleSignup =async()=>{
    await createUserWithEmailAndPassword(auth,email,password).then(async(resp)=>{
      const user=resp.user
      console.log(user)
      await saveUser(user)
    }).catch(e=>{
      console.log(e.message);
    })
    
  };
  const saveUser=async(user)=>{
    const data ={
      userName:username,
      email:email,
      member:false,
      created_at:serverTimestamp(),
      uid:user?.uid
      
    }
   await setDoc(doc(db,"users",email),data)
   setUserDetail(data)
  }
  
  return (

    <ThemeView style={[styles.container,style.container]} 
    colors={[
        "#4a0459",
        "#0f1b3d",
        "#7c0b683d",
        "#0f1b3d",
        "#4a0459",
      ]}  start={{ x: 1, y: 0 }}  end={{ x: 0, y: 1}}>
        
      <View style ={[styles.card,style.box]}>

        <View >
      <Text style={[styles.title,style.title]}>Create a profile</Text>
          <Text style={[styles.description,{fontFamily:"lexend_L"}]}>
          create a profile free in less than a minute.
          </Text>
          </View>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

      <View style={[styles.card,]}>
                    <Text style={[styles.description,{ alignSelf:'flex-end'}]}>
        Already have an account ?  <Link style={[{ color: ' rgba(151,213,244,0.712) ',fontFamily:"lexend_B"}]}  href ="/login">Login</Link>
      </Text>
       
      <ThemeSBtn style={style.SignBtn} onPress={handleSignup}>
       <Image style={style.icon} source={require("../../assets/Icons/google.png")} />       
       <Text style={[styles.title,{ fontSize: 18, fontWeight: ' 900',  }]} > Signup with Google
         </Text>
           
      </ThemeSBtn>
            <ThemeSBtn style={style.SignBtn} onPress={handleSignup}>
        
          <Image style={style.icon} source={require("../../assets/Icons/apple.png")} />   
     <Text style={[styles.title,{ fontSize: 18, fontWeight: ' 900', }]} > Signup with Apple</Text>
           
      </ThemeSBtn>
           <Text >
           <View style={style.hr}>
             
           </View> <Text style={style.hrText}>OR</Text>     <View style={style.hr}></View></Text> 
      <Text style={style.text}> Email*</Text>
      <TextInput  style={[styles.secondaryBtn,style.text]} onChangeText={(value)=>{setEmail(value)}}
      
      />
      
        <Text style={style.text}> Username*</Text>

      <TextInput  style={[styles.secondaryBtn, styles.TextInput,style.text]} onChangeText={(value)=>{setUsername(value)}}
      
      />
             <Text style={style.text}> Password*</Text>

      <TextInput  style={[styles.secondaryBtn, styles.TextInput,style.text]} onChangeText={(value)=>{setPassword(value)}}
      
      />
      <ThemeSBtn style={styles.primaryBtn} onPress={handleSignup}>
            
          <Text style={[styles.title,{ fontSize: 18, fontWeight: ' 900',fontFamily:'lexend_B', } ]} > Done</Text>
           
      </ThemeSBtn>
      <Link href={"../(tab)/home"} >
        tabs jsjk
      </Link>
    </View>
      </KeyboardAvoidingView>
        </View>

    </ThemeView>

  );
};

const style = StyleSheet.create({
  container: {
    width: '100%',
    // justifyContent: 'space-around',
    // alignItems: 'center',
  },
  title:{
    fontSize: 35,
    alignSelf:"center",
    fontFamily:"lexend_B",
  },
  card:{
    flex: 1,
  },
  TextInput:{
    padding: 5,
    backgroundColor: 'white',
    fontSize: 20,
  },
  box:{
    flex:1,
    paddingTop: 0,
    marginTop: 20,
    justifyContent: 'center',
  },
  SignBtn:{
    marginTop: 10,
    height: 50,
    display: 'flex',
  flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingLeft: 20,
    paddingRight: 20,
    
    
  },
  icon:{
    width:25,
    height: 25,
    contain:"cover"
    
  },
  text:{
    fontFamily:"lexend_B",
    color: 'white',
  },
  hr:{
    width: "40%",
    marginTop:10,
    height: 1,
    backgroundColor: 'white',
    
  },
  hrText:{
    textAlign: ' center',
  }
});

export default Signup;