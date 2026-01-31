
import { Image, View, Text, StyleSheet, ActivityIndicator,TextInput ,Alert} from 'react-native';
import {ThemeView,ThemeSBtn} from "../../themes/themeView.jsx"
import { Ionicons } from "@expo/vector-icons";

import {useState,useContext} from "react"
import styles from "../../styles/styles.js"
import {Link} from "expo-router"
import {auth,db} from "../../config/firebase";
import {setDoc,doc} from "firebase/firestore"
import {userDetailContex } from "./../../contex/userDetailContex.jsx"
import {signInWithEmailAndPassword} from "firebase/auth"
const Login = () => {
  const [email, setEmail] = useState("")
  const [password,setPassword] = useState("")
   const [loading,setloading] = useState(false)
  
  const {userDetail,setUserDetail} = useContext(userDetailContex)
  const handleLogin =()=>{
    setloading(true)
    signInWithEmailAndPassword(auth,email,password).then(async(resp)=>{
      const user = resp.user
      Alert.alert("success","sucessful log in")
      await getUserDetail()
      setloading(false)
    }).catch(e=>{ 
      
      console.log(e)
      setloading(false)
      
    }
      )
  }
 const getUserDetail=async()=>{
   const result =  await getDoc(doc(db,"users",email))
   console.log(result.data())
   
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
      <View style ={[styles.box,style.box]}>
           <Image source ={require("../../assets/images/logoFu.png")} style={[styles.logoBlob,{width:150,
             height: 150,
           }]} />
      <Text style={[styles.title,style.title]}y>welcome Back</Text>
          <Text style={[styles.description,]}>
           Login to Continue by entering your account info
          </Text>
      <View style={[styles.card]}>
         <Text style={[{alignSelf:'flex-end'},style.label]}>
        Don't have an account ?. <Link  style={[{ color: ' rgba(151,213,244,0.712) ',fontFamily:"lexend_B"}]} href ="./signup"> Register</Link>
      </Text>
       <Text style={style.label}> E-mail</Text>

      <TextInput  style={[styles.secondaryBtn,style.label]} autoComplete="email" onChangeText={(value)=>{
        setEmail(value)
      }} 
      
      />
             <Text> Password</Text>

      <TextInput  style={[styles.secondaryBtn, styles.TextInput,style.label]} onChangeText={(value)=>{setPassword(value)}}
      placeholderTextColor="#fff"
      secureTextEntry={true}
      />
      <ThemeSBtn style={styles.primaryBtn} onPress={handleLogin}>
            
         { !loading ? <Text style={[styles.title,{ fontSize: 18, fontWeight: ' 900', }]} >Login to account</Text> :<ActivityIndicator size= {"large"}/>  } 
      </ThemeSBtn>
      </View>
              
      
      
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
    alignSelf:"center"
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
    paddingTop: 30,
    marginTop: 20,
  },
  label:{
    color: '#ffff',
  }
});

export default Login;